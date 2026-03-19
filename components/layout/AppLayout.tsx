'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, Calendar, BarChart2, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/coach', icon: MessageCircle, label: '코치' },
  { href: '/calendar', icon: Calendar, label: '캘린더' },
  { href: '/report', icon: BarChart2, label: '리포트' },
  { href: '/settings', icon: Settings, label: '설정' },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[220px] bg-bg-elevated border-r border-border shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
          <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center text-sm">🥭</div>
          <span className="text-body-strong text-text font-semibold">Mangopicker</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-2 flex flex-col gap-1">
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-3 h-10 rounded-sm text-small-strong transition-fast',
                  active
                    ? 'bg-accent-light text-accent border-l-2 border-accent'
                    : 'text-text-sub hover:bg-bg-hover'
                )}
              >
                <Icon size={16} />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Tablet Sidebar (collapsed) */}
      <aside className="hidden md:flex lg:hidden flex-col w-16 bg-bg-elevated border-r border-border shrink-0">
        <div className="flex items-center justify-center h-14 border-b border-border">
          <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center text-sm">🥭</div>
        </div>
        <nav className="flex-1 p-2 flex flex-col gap-1">
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={cn(
                  'flex items-center justify-center h-10 w-10 mx-auto rounded-sm transition-fast',
                  active ? 'bg-accent-light text-accent' : 'text-text-sub hover:bg-bg-hover'
                )}
              >
                <Icon size={18} />
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-bg-elevated border-t border-border z-50"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex h-16">
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex-1 flex flex-col items-center justify-center gap-0.5 text-caption transition-fast',
                  active ? 'text-accent' : 'text-text-muted'
                )}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
