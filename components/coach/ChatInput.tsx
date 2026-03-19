'use client'
import { useRef, useState, KeyboardEvent } from 'react'
import { Send, Paperclip } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  onSend: (message: string, files?: File[]) => void
  loading?: boolean
  placeholder?: string
}

export function ChatInput({ onSend, loading, placeholder = '할 일을 자유롭게 말해주세요...' }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleSend() {
    const text = value.trim()
    if (!text && files.length === 0) return
    onSend(text, files.length > 0 ? files : undefined)
    setValue('')
    setFiles([])
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleInput() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  return (
    <div className="border-t border-border bg-bg-card p-3">
      {/* File preview */}
      {files.length > 0 && (
        <div className="flex gap-2 mb-2 flex-wrap">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-1 bg-accent-light text-accent-text text-caption px-2 py-1 rounded-sm">
              <span className="max-w-[120px] truncate">{f.name}</span>
              <button onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))} className="opacity-60 hover:opacity-100">×</button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        {/* File attach */}
        <button
          onClick={() => fileRef.current?.click()}
          className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-text-sub rounded-full hover:bg-bg transition-fast shrink-0"
          aria-label="파일 첨부"
        >
          <Paperclip size={18} />
        </button>
        <input ref={fileRef} type="file" multiple className="hidden" onChange={handleFilePick}
          accept="image/*,.pdf,.txt,.md" />

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          disabled={loading}
          className={cn(
            'flex-1 resize-none bg-transparent text-body text-text placeholder:text-text-muted',
            'focus:outline-none min-h-[40px] py-2.5 leading-relaxed',
            'disabled:opacity-60'
          )}
        />

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={loading || (!value.trim() && files.length === 0)}
          className={cn(
            'w-10 h-10 flex items-center justify-center rounded-full transition-fast shrink-0',
            'bg-accent text-text hover:bg-accent-hover active:scale-95',
            'disabled:opacity-30 disabled:cursor-not-allowed'
          )}
          aria-label="전송"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
