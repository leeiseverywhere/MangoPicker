'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { CategoryChip } from '@/components/ui/CategoryChip'
import { Calendar, Clock } from 'lucide-react'
import { getPriorityColor } from '@/lib/utils'
import type { Task } from '@/types'

interface TaskCardProps {
  task: Task
  onComplete?: (id: string) => void
  onAddToCalendar?: (id: string) => void
  inline?: boolean // inside chat
}

export function TaskCard({ task, onComplete, onAddToCalendar, inline }: TaskCardProps) {
  const [done, setDone] = useState(task.status === 'completed')

  function handleCheck() {
    setDone(prev => !prev)
    onComplete?.(task.id)
  }

  return (
    <div
      className={cn(
        'bg-bg-card border border-border rounded-md transition-fast group',
        inline ? 'p-3' : 'p-3 px-4',
        done ? 'opacity-60' : 'hover:shadow-sm hover:bg-bg-hover',
        task.category && 'border-l-[3px]'
      )}
      style={task.category ? { borderLeftColor: task.category.color } : undefined}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleCheck}
          className={cn(
            'w-5 h-5 rounded-sm border-2 shrink-0 mt-0.5 transition-fast flex items-center justify-center',
            done
              ? 'bg-success border-success text-white'
              : 'border-border-strong hover:border-accent'
          )}
          aria-label={done ? '완료 취소' : '완료 표시'}
        >
          {done && <span className="text-[10px]">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className={cn('text-body-strong text-text truncate', done && 'line-through text-text-muted')}>
              {task.title}
            </p>
            {/* Priority dot */}
            <span className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: getPriorityColor(task.priority) }} />
          </div>

          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {task.category && <CategoryChip category={task.category} />}
            {task.duration_min && (
              <span className="flex items-center gap-0.5 text-caption text-text-muted">
                <Clock size={10} />
                {task.duration_min}분
              </span>
            )}
            {task.scheduled_at && (
              <span className="flex items-center gap-0.5 text-caption text-text-muted">
                <Calendar size={10} />
                {new Date(task.scheduled_at).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
        </div>

        {/* Add to calendar button (inline/chat mode) */}
        {inline && !task.gcal_event_id && onAddToCalendar && (
          <button
            onClick={() => onAddToCalendar(task.id)}
            className="shrink-0 text-caption text-accent hover:underline whitespace-nowrap"
          >
            캘린더 추가
          </button>
        )}
      </div>
    </div>
  )
}
