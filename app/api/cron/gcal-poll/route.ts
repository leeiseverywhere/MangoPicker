import { createClient } from '@/lib/supabase/server'
import Anthropic from '@anthropic-ai/sdk'
import { google } from 'googleapis'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// Called by Supabase pg_cron every 5 minutes
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = await createClient()
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()

  // Get all users with GCal integration
  const { data: integrations } = await supabase
    .from('user_integrations')
    .select('user_id, access_token_encrypted, refresh_token_encrypted, calendar_id, token_expires_at')
    .eq('provider', 'google_calendar')

  for (const integration of integrations || []) {
    try {
      const oauth2 = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
      )

      // Check if token needs refresh
      if (!integration.access_token_encrypted) continue
      oauth2.setCredentials({
        access_token: integration.access_token_encrypted, // decrypted in real impl
        refresh_token: integration.refresh_token_encrypted,
      })

      const calendar = google.calendar({ version: 'v3', auth: oauth2 })
      const calId = integration.calendar_id || 'primary'

      const { data } = await calendar.events.list({
        calendarId: calId,
        updatedMin: fiveMinutesAgo,
        singleEvents: true,
      })

      const changedEvents = data.items?.filter(e =>
        e.updated && new Date(e.updated) > new Date(fiveMinutesAgo)
      ) || []

      for (const event of changedEvents) {
        // Find matching task
        const { data: task } = await supabase
          .from('tasks')
          .select('id, title, scheduled_at')
          .eq('user_id', integration.user_id)
          .eq('gcal_event_id', event.id)
          .single()

        if (!task) continue

        // Generate AI reaction
        const response = await anthropic.messages.create({
          model: 'claude-sonnet-4-6',
          max_tokens: 150,
          messages: [{
            role: 'user',
            content: `'${task.title}' 일정이 캘린더에서 변경됐어. 짧게 반응해줘 (1-2문장, 공감하는 톤).`
          }]
        })

        const reaction = response.content[0].type === 'text' ? response.content[0].text : ''

        await supabase.from('chat_messages').insert({
          user_id: integration.user_id,
          role: 'assistant',
          content: `📅 ${reaction}`,
          message_type: 'gcal_reaction',
          metadata: { event_id: event.id, task_id: task.id },
        })

        // Update task scheduled_at
        if (event.start?.dateTime) {
          await supabase.from('tasks')
            .update({ scheduled_at: event.start.dateTime })
            .eq('id', task.id)
        }
      }
    } catch (err) {
      // Token refresh failure — insert reconnect notification
      await supabase.from('chat_messages').insert({
        user_id: integration.user_id,
        role: 'assistant',
        content: '⚠️ Google 캘린더 연결이 끊겼어요. 설정에서 재연결해주세요.',
        message_type: 'gcal_reaction',
      })
    }
  }

  return NextResponse.json({ ok: true })
}
