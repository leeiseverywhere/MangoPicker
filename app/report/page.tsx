'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AppLayout from '@/components/layout/AppLayout'
import { EmptyState } from '@/components/ui/EmptyState'
import { useRouter } from 'next/navigation'
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, eachDayOfInterval } from 'date-fns'
import { ko } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import type { Task, Category } from '@/types'

type Period = 'weekly' | 'monthly' | 'yearly'

export default function ReportPage() {
  const [period, setPeriod] = useState<Period>('weekly')
  const [tasks, setTasks] = useState<Task[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [period])

  async function loadData() {
    const now = new Date()
    let start: string, end: string

    if (period === 'weekly') {
      start = format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd')
      end = format(endOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd')
    } else if (period === 'monthly') {
      start = format(startOfMonth(now), 'yyyy-MM-dd')
      end = format(endOfMonth(now), 'yyyy-MM-dd')
    } else {
      start = format(startOfYear(now), 'yyyy-MM-dd')
      end = format(endOfYear(now), 'yyyy-MM-dd')
    }

    const [{ data: t }, { data: c }] = await Promise.all([
      supabase.from('tasks').select('*, category:categories(*)').gte('created_at', `${start}T00:00:00`).lte('created_at', `${end}T23:59:59`),
      supabase.from('categories').select('*').order('sort_order'),
    ])
    setTasks(t || [])
    setCategories(c || [])
  }

  const completed = tasks.filter(t => t.status === 'completed')
  const completionRate = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0

  // Category breakdown
  const catBreakdown = categories.map(cat => {
    const catTasks = tasks.filter(t => t.category_id === cat.id)
    const catDone = catTasks.filter(t => t.status === 'completed')
    return { cat, total: catTasks.length, done: catDone.length }
  }).filter(c => c.total > 0)

  // Yearly heatmap
  const yearDays = period === 'yearly'
    ? eachDayOfInterval({ start: startOfYear(new Date()), end: endOfYear(new Date()) })
    : []

  return (
    <AppLayout>
      <div className="flex flex-col h-full pb-16 md:pb-0 overflow-y-auto">
        {/* Header + period tabs */}
        <div className="sticky top-0 z-10 bg-bg-card border-b border-border px-4 py-3">
          <h1 className="text-h3 mb-3">리포트</h1>
          <div className="flex gap-1 bg-bg rounded-md p-1">
            {(['weekly', 'monthly', 'yearly'] as Period[]).map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={cn(
                  'flex-1 py-1.5 text-small-strong rounded-sm transition-fast',
                  period === p ? 'bg-bg-card shadow-xs text-text' : 'text-text-muted'
                )}>
                {p === 'weekly' ? '주간' : p === 'monthly' ? '월간' : '연간'}
              </button>
            ))}
          </div>
        </div>

        {tasks.length === 0 ? (
          <EmptyState icon="🌱" title="아직 기록이 없어요"
            description="3일만 써보면 패턴이 보이기 시작해요"
            action={{ label: '코치에서 시작', onClick: () => router.push('/coach') }}
            className="flex-1"
          />
        ) : (
          <div className="p-4 space-y-4">
            {/* Completion ring */}
            <div className="bg-bg-card rounded-lg p-5 border border-border flex items-center gap-5">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#E5DFD5" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#F0A500" strokeWidth="3"
                    strokeDasharray={`${completionRate * 0.942} 94.2`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-h2 text-text">{completionRate}%</span>
                </div>
              </div>
              <div>
                <p className="text-body-strong text-text">완료율</p>
                <p className="text-small text-text-sub">{completed.length}/{tasks.length}개 완료</p>
              </div>
            </div>

            {/* Category breakdown */}
            {catBreakdown.length > 0 && (
              <div className="bg-bg-card rounded-lg p-4 border border-border">
                <h3 className="text-h3 mb-3">카테고리별 현황</h3>
                <div className="space-y-3">
                  {catBreakdown.map(({ cat, total, done }) => (
                    <div key={cat.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-small-strong text-text flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                          {cat.name}
                        </span>
                        <span className="text-caption text-text-muted">{done}/{total}</span>
                      </div>
                      <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all"
                          style={{ width: `${total > 0 ? (done / total) * 100 : 0}%`, backgroundColor: cat.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Yearly heatmap */}
            {period === 'yearly' && (
              <div className="bg-bg-card rounded-lg p-4 border border-border">
                <h3 className="text-h3 mb-3">연간 활동</h3>
                <div className="flex flex-wrap gap-0.5">
                  {yearDays.map(day => {
                    const dayStr = format(day, 'yyyy-MM-dd')
                    const count = tasks.filter(t => t.created_at?.startsWith(dayStr) && t.status === 'completed').length
                    const intensity = count === 0 ? '#E5DFD5' : count < 3 ? '#FEF3DC' : count < 5 ? '#F0C060' : '#F0A500'
                    return (
                      <div key={dayStr} title={`${dayStr}: ${count}개`}
                        className="w-3 h-3 rounded-xs"
                        style={{ backgroundColor: intensity }} />
                    )
                  })}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-caption text-text-muted">적음</span>
                  {['#E5DFD5', '#FEF3DC', '#F0C060', '#F0A500'].map(c => (
                    <div key={c} className="w-3 h-3 rounded-xs" style={{ backgroundColor: c }} />
                  ))}
                  <span className="text-caption text-text-muted">많음</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
