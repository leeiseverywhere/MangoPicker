import { createClient } from '@/lib/supabase/server'
import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// Called by Supabase pg_cron at 07:00 KST daily
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = await createClient()
  const today = new Date().toISOString().split('T')[0]

  // Get all users
  const { data: users } = await supabase.auth.admin.listUsers()
  if (!users) return NextResponse.json({ ok: true })

  for (const user of users.users) {
    // Check if briefing already exists for today
    const { data: existing } = await supabase
      .from('chat_messages')
      .select('id')
      .eq('user_id', user.id)
      .eq('message_type', 'morning_briefing')
      .gte('created_at', `${today}T00:00:00`)
      .single()

    if (existing) continue

    // Get pending tasks
    const { data: tasks } = await supabase
      .from('tasks')
      .select('title, priority, category:categories(name)')
      .eq('user_id', user.id)
      .in('status', ['pending', 'in_progress'])
      .order('priority')
      .limit(10)

    const taskList = tasks?.map(t => `- ${t.title} (${t.priority})`).join('\n') || '없음'

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      messages: [{
        role: 'user',
        content: `오늘의 할 일 목록:\n${taskList}\n\n오늘 Morning Briefing을 작성해줘. 우선순위 3가지를 추천하고 짧게 동기부여 한마디 해줘.`
      }]
    })

    const content = response.content[0].type === 'text' ? response.content[0].text : ''

    await supabase.from('chat_messages').insert({
      user_id: user.id,
      role: 'assistant',
      content: `🌅 **Morning Briefing**\n\n${content}`,
      message_type: 'morning_briefing',
    })
  }

  return NextResponse.json({ ok: true })
}
