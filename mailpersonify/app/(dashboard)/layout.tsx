'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useClerk, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Mail,
  User,
  CreditCard,
  LogOut,
  Zap,
} from 'lucide-react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/history', label: 'History', icon: Mail },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/buy-credits', label: 'Buy Credits', icon: CreditCard },
]

function Sidebar() {
  const pathname = usePathname()
  const { signOut } = useClerk()
  const { user } = useUser()
  const router = useRouter()

  const firstName = user?.firstName || user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'User'

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(href)
  }

  return (
    <aside
      className="hidden md:flex flex-col fixed left-0 top-0 h-full z-30 transition-all duration-300"
      style={{
        width: '240px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-subtle)',
      }}
    >
      <Link
        href="/"
        className="flex items-center gap-2.5 px-6 h-16 flex-shrink-0 hover:opacity-90 group transition-opacity"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0 group-hover:scale-105 transition-transform"
          style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
        >
          M
        </div>
        <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group"
              style={
                active
                  ? {
                      background: 'rgba(255,255,255,0.08)',
                      color: 'var(--accent-primary)',
                      borderLeft: '3px solid var(--accent-primary)',
                    }
                  : {
                      color: 'var(--text-secondary)',
                      borderLeft: '3px solid transparent',
                    }
              }
              onMouseEnter={e => {
                if (!active) {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'var(--bg-glass)'
                  el.style.color = 'var(--text-primary)'
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'transparent'
                  el.style.color = 'var(--text-secondary)'
                }
              }}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {item.label}
              {item.label === 'Buy Credits' && (
                <span
                  className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--accent-primary)' }}
                >
                  <Zap size={10} className="inline" />
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div
        className="p-4 flex-shrink-0"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3 mb-3">
          {user?.imageUrl ? (
            <img
              src={user.imageUrl}
              alt={firstName}
              className="w-8 h-8 rounded-full flex-shrink-0"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: '#050505',
              }}
            >
              {firstName[0]?.toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
              {firstName}
            </p>
            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
              {user?.emailAddresses?.[0]?.emailAddress}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut(() => router.push('/'))}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200"
          style={{ color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'rgba(239,68,68,0.08)'
            el.style.color = 'var(--danger)'
            el.style.borderColor = 'rgba(239,68,68,0.3)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'transparent'
            el.style.color = 'var(--text-muted)'
            el.style.borderColor = 'var(--border-subtle)'
          }}
        >
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

/* ── Mobile bottom tab bar ── */
function MobileTabBar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(href)
  }

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around h-16 px-2"
      style={{
        background: 'rgba(15,15,17,0.95)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      {NAV_ITEMS.map(item => {
        const active = isActive(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200"
            style={active ? { color: 'var(--accent-primary)' } : { color: 'var(--text-muted)' }}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Sidebar />
      <MobileTabBar />

      {/* Main content — offset by sidebar width on desktop */}
      <div
        className="md:pl-[240px] pb-16 md:pb-0 min-h-screen"
      >
        {children}
      </div>
    </div>
  )
}
