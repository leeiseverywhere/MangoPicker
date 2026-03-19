import { cn } from '@/lib/utils'
import { formatRelative } from '@/lib/utils'
import type { ChatMessage } from '@/types'

interface ChatBubbleProps {
  message: ChatMessage
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%]">
          <div className="bg-accent text-text px-4 py-3 rounded-[16px_4px_16px_16px] text-body">
            {message.content}
          </div>
          <p className="text-caption text-text-muted mt-1 text-right">
            {formatRelative(message.created_at)}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3 max-w-[85%]">
      {/* Mango Avatar */}
      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shrink-0 mt-0.5 text-sm">
        🥭
      </div>
      <div>
        <div className={cn(
          'text-body text-text whitespace-pre-wrap',
          message.message_type === 'morning_briefing' && 'font-medium',
        )}>
          {message.content}
        </div>
        <p className="text-caption text-text-muted mt-1">
          {formatRelative(message.created_at)}
        </p>
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shrink-0 text-sm">🥭</div>
      <div className="flex items-center gap-1 py-2">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-2 h-2 bg-text-muted rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  )
}
