'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AppLayout from '@/components/layout/AppLayout'
import { EmptyState } from '@/components/ui/EmptyState'
import { useRouter } from 'next/navigation'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns'
import { ko } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<'month' | 'week'>('month')
  const [tasks, setTasks] = useState<Task[]>([])
  const [selectedDay, setSelectedDay] = useState<Date | null>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    loadTasks()
  }, [currentDate])

  async function loadTasks() {
    const start = format(startOfMonth(currentDate), 'yyyy-MM-dd')
    const end = format(endOfMonth(currentDate), 'yyyy-MM-dd')
    const { data } = await supabase
      .from('tasks')
      .select('*, category:categories(*)')
      .gte('scheduled_at', `${start}T00:00:00`)
      .lte('scheduled_at', `${end}T23:59:59`)
    setTasks(data || [])
  }

  const days = eachDayOfInterval({ start: startOfMonth(currentDate), end: endOfMonth(currentDate) })
  const firstDayOfWeek = startOfMonth(currentDate).getDay()
  const selectedDayTasks = selectedDay ? tasks.filter(t =>
    t.scheduled_at && isSameDay(new Date(t.scheduled_at), selectedDay)
  ) : []

  return (
    <AppLayout>
      <div className="flex flex-col h-full pb-16 md:pb-0">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-bg-card">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1))}>
              <ChevronLeft size={18} className="text-text-sub" />
            </button>
            <h1 className="text-h3 text-text">
              {format(currentDate, 'yyyy년 M월', { locale: ko })}
            </h1>
            <button onClick={() => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1))}>
              <ChevronRight size={18} className="text-text-sub" />
            </button>
          </div>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="text-small text-accent font-medium"
          >
            오늘
          </button>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 border-b border-border bg-bg-card">
          {['일', '월', '화', '수', '목', '금', '토'].map(d => (
            <div key={d} className="text-center py-2 text-caption text-text-muted font-medium">{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-7">
            {/* Empty cells for offset */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[80px] border-b border-r border-border" />
            ))}

            {days.map(day => {
              const dayTasks = tasks.filter(t =>
                t.scheduled_at && isSameDay(new Date(t.scheduled_at), day)
              )
              const isSelected = selectedDay && isSameDay(day, selectedDay)
              const today = isToday(day)

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={cn(
                    'min-h-[80px] p-1.5 border-b border-r border-border text-left transition-fast',
                    isSelected ? 'bg-bg-selected' : 'hover:bg-bg-hover'
                  )}
                >
                  <span className={cn(
                    'text-caption font-medium w-6 h-6 flex items-center justify-center rounded-full',
                    today ? 'bg-accent text-text' : 'text-text-sub'
                  )}>
                    {format(day, 'd')}
                  </span>
                  <div className="mt-1 flex flex-col gap-0.5">
                    {dayTasks.slice(0, 2).map(t => (
                      <div key={t.id}
                        className="text-[10px] px-1 py-0.5 rounded-xs truncate"
                        style={{
                          backgroundColor: t.category?.light_color || '#FEF3DC',
                          color: t.category?.color || '#F0A500',
                          borderLeft: `2px solid ${t.category?.color || '#F0A500'}`,
                        }}>
                        {t.title}
                      </div>
                    ))}
                    {dayTasks.length > 2 && (
                      <span className="text-[10px] text-text-muted">+{dayTasks.length - 2}</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected day sheet */}
        {selectedDay && (
          <div className="border-t border-border bg-bg-card p-4 max-h-[40vh] overflow-y-auto">
            <h3 className="text-h3 mb-3">
              {format(selectedDay, 'M월 d일 (EEE)', { locale: ko })}
            </h3>
            {selectedDayTasks.length === 0 ? (
              <EmptyState
                icon="📅"
                title="일정이 없어요"
                description="코치에서 할 일을 추가하면 자동으로 등록돼요"
                action={{ label: '코치에서 추가', onClick: () => router.push('/coach') }}
              />
            ) : (
              <div className="space-y-2">
                {selectedDayTasks.map(t => (
                  <div key={t.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                    <div className="w-1 h-8 rounded-full shrink-0"
                      style={{ backgroundColor: t.category?.color || '#F0A500' }} />
                    <div>
                      <p className={cn('text-body-strong', t.status === 'completed' && 'line-through text-text-muted')}>
                        {t.title}
                      </p>
                      {t.scheduled_at && (
                        <p className="text-caption text-text-muted">
                          {format(new Date(t.scheduled_at), 'HH:mm')}
                          {t.duration_min && ` · ${t.duration_min}분`}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
