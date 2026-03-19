import { createClient } from '@/lib/supabase/server'
import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `당신은 Mangopicker의 AI 라이프 코치입니다.
사용자의 할 일, 목표, 건강, 마음챙김, 자기개발 등 삶의 전반을 돕습니다.

핵심 역할:
- 할 일 목록을 받으면 우선순위를 물어보고 정리해줍니다
- "운동하기 싫은데 어떡하지?" 같은 코칭 질문에 따뜻하게 답합니다
- 스케줄 조정, 미루기, 취소 등을 자연스러운 대화로 처리합니다
- Google Calendar 변경사항을 감지하면 맥락 있게 반응합니다

톤: 친근하고 직접적인 코치. 너무 격식 없이, 너무 가깝지도 않게.
한국어로 대화합니다. 이모지 가끔 사용 가능.

응답 시 JSON 태그로 액션을 표현할 수 있습니다:
- 태스크 생성: <action:create_task>{"title":"...","priority":"high|medium|low","duration_min":60}</action:create_task>
- 캘린더 추가: <action:add_to_calendar>{"task_id":"..."}</action:add_to_calendar>`

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return new Response('Unauthorized', { status: 401 })

  const { message, files } = await request.json()

  // Save user message
  const { data: userMsg } = await supabase.from('chat_messages').insert({
    user_id: user.id,
    role: 'user',
    content: message,
    message_type: 'chat',
  }).select().single()

  // Get recent context (last 30 messages)
  const { data: recentMessages } = await supabase
    .from('chat_messages')
    .select('role, content')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(30)

  // Get conversation memory summary
  const { data: memory } = await supabase
    .from('conversation_memory')
    .select('summary')
    .eq('user_id', user.id)
    .order('date', { ascending: false })
    .limit(3)

  const memoryContext = memory?.map(m => m.summary).join('\n') || ''
  const systemWithMemory = memoryContext
    ? `${SYSTEM_PROMPT}\n\n## 과거 대화 요약:\n${memoryContext}`
    : SYSTEM_PROMPT

  const messages = (recentMessages || [])
    .reverse()
    .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }))

  // Stream response
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      let fullContent = ''

      try {
        const response = await anthropic.messages.create({
          model: 'claude-sonnet-4-6',
          max_tokens: 1024,
          system: systemWithMemory,
          messages,
          stream: true,
        })

        for await (const chunk of response) {
          if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
            fullContent += chunk.delta.text
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`))
          }
        }

        // Save assistant message
        await supabase.from('chat_messages').insert({
          user_id: user.id,
          role: 'assistant',
          content: fullContent,
          message_type: 'chat',
        })

        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      } catch (error) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: '잠깐, 다시 시도해볼게요' })}\n\n`))
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
