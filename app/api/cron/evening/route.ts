import { createClient } from '@/lib/supabase/server'
import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// Called by Supabase pg_cron at 22:00 KST daily
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = await createClient()
  const today = new Date().toISOString().split('T')[0]

  const { data: users } = await supabase.auth.admin.listUsers()
  if (!users) return NextResponse.json({ ok: true })

  for (const user of users.users) {
    const { data: existing } = await supabase
      .from('chat_messages')
      .select('id')
      .eq('user_id', user.id)
      .eq('message_type', 'evening_recap')
      .gte('created_at', `${today}T00:00:00`)
      .single()

    if (existing) continue

    const { data: completed } = await supabase
      .from('tasks')
      .select('title, category:categories(name)')
      .eq('user_id', user.id)
      .eq('status', 'completed')
      .gte('completed_at', `${today}T00:00:00`)

    const { data: pending } = await supabase
      .from('tasks')
      .select('title, priority')
      .eq('user_id', user.id)
      .in('status', ['pending', 'in_progress'])

    const completedList = completed?.map(t => `- ${t.title}`).join('\n') || '없음'
    const pendingList = pending?.map(t => `- ${t.title}`).join('\n') || '없음'

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      messages: [{
        role: 'user',
        content: `오늘 완료: \n${completedList}\n\n미완료:\n${pendingList}\n\nEvening Recap을 써줘. 따뜻하게, 잘한 것 칭찬하고, 내일 이월할 것 제안해줘.`
      }]
    })

    const content = response.content[0].type === 'text' ? response.content[0].text : ''

    await supabase.from('chat_messages').insert({
      user_id: user.id,
      role: 'assistant',
      content: `🌙 **Evening Recap**\n\n${content}`,
      message_type: 'evening_recap',
    })
  }

  return NextResponse.json({ ok: true })
}
