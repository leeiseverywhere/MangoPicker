'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AppLayout from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/Button'
import { CategoryChip } from '@/components/ui/CategoryChip'
import { useToast } from '@/components/ui/Toast'
import { useRouter } from 'next/navigation'
import type { Category } from '@/types'

const DEFAULT_CATEGORIES: Omit<Category, 'id' | 'user_id' | 'created_at'>[] = [
  { name: 'Monetizing', color: '#8B5CF6', light_color: '#F3EEFF', icon: '💰', sort_order: 0 },
  { name: 'Health', color: '#3D9A6B', light_color: '#E8F5EE', icon: '💪', sort_order: 1 },
  { name: 'Mindfulness', color: '#3B82F6', light_color: '#EFF6FF', icon: '🧘', sort_order: 2 },
  { name: 'Self Development', color: '#F0A500', light_color: '#FEF3DC', icon: '📚', sort_order: 3 },
  { name: 'Learning', color: '#EC4899', light_color: '#FDF2F8', icon: '🎓', sort_order: 4 },
  { name: 'Life Admin', color: '#6B7280', light_color: '#F3F4F6', icon: '🏠', sort_order: 5 },
  { name: 'Personal', color: '#14B8A6', light_color: '#F0FDFA', icon: '✨', sort_order: 6 },
]

export default function SettingsPage() {
  const [user, setUser] = useState<{ email?: string; avatar_url?: string } | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [gcalConnected, setGcalConnected] = useState(false)
  const [newCatName, setNewCatName] = useState('')
  const supabase = createClient()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const { data: { user: u } } = await supabase.auth.getUser()
    if (u) {
      setUser({ email: u.email, avatar_url: u.user_metadata?.avatar_url })
    }
    const { data: cats } = await supabase.from('categories').select('*').order('sort_order')
    if (cats && cats.length > 0) {
      setCategories(cats)
    } else if (u) {
      // Seed default categories
      const { data: seeded } = await supabase.from('categories').insert(
        DEFAULT_CATEGORIES.map(c => ({ ...c, user_id: u.id }))
      ).select()
      setCategories(seeded || [])
    }
    const { data: integration } = await supabase
      .from('user_integrations')
      .select('id')
      .eq('provider', 'google_calendar')
      .single()
    setGcalConnected(!!integration)
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  async function handleAddCategory() {
    if (!newCatName.trim()) return
    const { data: u } = await supabase.auth.getUser()
    if (!u.user) return
    const { data } = await supabase.from('categories').insert({
      user_id: u.user.id,
      name: newCatName.trim(),
      color: '#F0A500',
      light_color: '#FEF3DC',
      icon: '⭐',
      sort_order: categories.length,
    }).select().single()
    if (data) {
      setCategories(prev => [...prev, data])
      setNewCatName('')
      toast('카테고리 추가됐어요', 'success')
    }
  }

  async function handleDeleteCategory(id: string) {
    await supabase.from('categories').delete().eq('id', id)
    setCategories(prev => prev.filter(c => c.id !== id))
    toast('카테고리 삭제됐어요')
  }

  return (
    <AppLayout>
      <div className="flex flex-col h-full pb-16 md:pb-0 overflow-y-auto">
        <div className="px-4 py-3 border-b border-border bg-bg-card">
          <h1 className="text-h3">설정</h1>
        </div>

        <div className="p-4 space-y-4">
          {/* Profile */}
          <section className="bg-bg-card rounded-lg border border-border p-4">
            <h2 className="text-h3 mb-3">프로필</h2>
            <div className="flex items-center gap-3">
              {user?.avatar_url ? (
                <img src={user.avatar_url} alt="avatar" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-lg">🥭</div>
              )}
              <div>
                <p className="text-body-strong">{user?.email}</p>
                <p className="text-caption text-text-muted">Google 계정으로 로그인됨</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-4 text-error" onClick={handleSignOut}>
              로그아웃
            </Button>
          </section>

          {/* Google Calendar */}
          <section className="bg-bg-card rounded-lg border border-border p-4">
            <h2 className="text-h3 mb-1">Google 캘린더</h2>
            <p className="text-caption text-text-muted mb-3">
              {gcalConnected ? '연결됨 — 태스크가 자동으로 등록돼요' : '연결하면 태스크가 자동으로 캘린더에 등록돼요'}
            </p>
            <Button
              variant={gcalConnected ? 'secondary' : 'primary'}
              size="sm"
            >
              {gcalConnected ? '재연결' : '캘린더 연결'}
            </Button>
          </section>

          {/* Categories */}
          <section className="bg-bg-card rounded-lg border border-border p-4">
            <h2 className="text-h3 mb-3">카테고리 관리</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map(cat => (
                <div key={cat.id} className="flex items-center gap-1">
                  <CategoryChip category={cat} />
                  <button
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="text-text-muted hover:text-error text-caption ml-0.5"
                    aria-label={`${cat.name} 삭제`}
                  >×</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddCategory()}
                placeholder="새 카테고리 이름"
                className="flex-1 border border-border rounded-md px-3 py-2 text-small bg-bg focus:outline-none focus:border-accent"
              />
              <Button variant="secondary" size="sm" onClick={handleAddCategory}>추가</Button>
            </div>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
