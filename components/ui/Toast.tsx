'use client'
import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

type ToastType = 'default' | 'success' | 'error'

interface Toast {
  id: string
  message: string
  type: ToastType
}

interface ToastContextValue {
  toast: (message: string, type?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((message: string, type: ToastType = 'default') => {
    const id = crypto.randomUUID()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 md:bottom-6"
        style={{ bottom: 'calc(env(safe-area-inset-bottom) + 80px)' }}>
        {toasts.map(t => (
          <div key={t.id}
            className={cn(
              'flex items-center gap-3 bg-text text-white px-4 py-3 rounded-md shadow-lg max-w-xs',
              'animate-in slide-in-from-bottom-2 duration-200',
              t.type === 'success' && 'border-l-4 border-success',
              t.type === 'error' && 'border-l-4 border-error'
            )}>
            <span className="text-small flex-1">{t.message}</span>
            <button onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))}>
              <X size={14} className="text-white/60 hover:text-white" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
