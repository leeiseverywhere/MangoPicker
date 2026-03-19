'use client'
import { useEffect, useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AppLayout from '@/components/layout/AppLayout'
import { ChatBubble, TypingIndicator } from '@/components/coach/ChatBubble'
import { ChatInput } from '@/components/coach/ChatInput'
import { EmptyState } from '@/components/ui/EmptyState'
import type { ChatMessage } from '@/types'

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoad, setInitialLoad] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  useEffect(() => {
    loadMessages()
    // Realtime subscription
    const channel = supabase
      .channel('chat_messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages' },
        payload => {
          setMessages(prev => [...prev, payload.new as ChatMessage])
        })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function loadMessages() {
    const { data } = await supabase
      .from('chat_messages')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(50)
    setMessages(data || [])
    setInitialLoad(false)
  }

  async function handleSend(text: string) {
    if (!text.trim()) return
    setLoading(true)

    // Optimistic user message
    const optimistic: ChatMessage = {
      id: `opt-${Date.now()}`,
      user_id: '',
      role: 'user',
      content: text,
      message_type: 'chat',
      created_at: new Date().toISOString(),
    }
    setMessages(prev => [...prev, optimistic])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })

      if (!res.ok || !res.body) throw new Error('Chat failed')

      // Stream response
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let aiContent = ''
      const aiId = `ai-${Date.now()}`

      // Add placeholder AI message
      const aiMsg: ChatMessage = {
        id: aiId,
        user_id: '',
        role: 'assistant',
        content: '',
        message_type: 'chat',
        created_at: new Date().toISOString(),
      }
      setMessages(prev => [...prev, aiMsg])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n').filter(l => l.startsWith('data: '))
        for (const line of lines) {
          const data = line.slice(6)
          if (data === '[DONE]') break
          try {
            const { text: t } = JSON.parse(data)
            if (t) {
              aiContent += t
              setMessages(prev => prev.map(m => m.id === aiId ? { ...m, content: aiContent } : m))
            }
          } catch {}
        }
      }
    } catch {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        user_id: '',
        role: 'assistant',
        content: '잠깐, 다시 시도해볼게요. 😅',
        message_type: 'chat',
        created_at: new Date().toISOString(),
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-4 py-3 border-b border-border bg-bg-card">
          <h1 className="text-h3 text-text">코치</h1>
          <p className="text-caption text-text-muted">오늘 뭐 할까요?</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-4 space-y-4 scrollbar-hide">
          {!initialLoad && messages.length === 0 && (
            <EmptyState
              icon="🥭"
              title="안녕하세요! 오늘 뭐 할까요?"
              description="할 일을 자유롭게 말해주세요. 우선순위 정리부터 코칭까지 다 도와드릴게요."
            />
          )}

          {messages.map(msg => (
            <ChatBubble key={msg.id} message={msg} />
          ))}

          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <ChatInput onSend={handleSend} loading={loading} />

        {/* Mobile bottom tab padding */}
        <div className="md:hidden h-16" />
      </div>
    </AppLayout>
  )
}
