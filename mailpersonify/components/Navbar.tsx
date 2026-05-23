'use client'

import Link from 'next/link'
import { useClerk, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { Bell } from 'lucide-react'
import CreditsBadge from './CreditsBadge'

interface NavbarProps {
  creditsRefreshKey?: number
  onOpenPricing?: () => void
  pageTitle?: string
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Navbar({ creditsRefreshKey, onOpenPricing, pageTitle }: NavbarProps) {
  const { signOut } = useClerk()
  const { user } = useUser()
  const router = useRouter()

  const firstName = user?.firstName || user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'there'

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-6 h-16"
      style={{
        background: 'rgba(15,15,17,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {/* Left — Page Title */}
      <div>
        {pageTitle && (
          <h1
            className="text-base font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {pageTitle}
          </h1>
        )}
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-4">
        {/* Credits Badge */}
        <CreditsBadge refreshKey={creditsRefreshKey} onOpenPricing={onOpenPricing} />

        {/* Notification Bell */}
        <button
          aria-label="Notifications"
          className="relative flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 hover:scale-105"
          style={{
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <Bell size={16} />
          {/* Static indicator dot */}
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: 'var(--accent-primary)' }}
          />
        </button>

        {/* Greeting + Avatar */}
        <div className="flex items-center gap-3">
          <span
            className="text-sm hidden md:block"
            style={{ color: 'var(--text-secondary)' }}
          >
            {getGreeting()},{' '}
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {firstName}
            </span>{' '}
            👋
          </span>

          {/* Avatar + Sign Out dropdown */}
          <div className="relative group">
            {user?.imageUrl ? (
              <img
                src={user.imageUrl}
                alt={firstName}
                className="w-9 h-9 rounded-full cursor-pointer ring-2 ring-transparent group-hover:ring-[var(--accent-primary)] transition-all duration-200"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer ring-2 ring-transparent group-hover:ring-[var(--accent-primary)] transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  color: '#fff',
                }}
              >
                {firstName[0]?.toUpperCase()}
              </div>
            )}

            {/* Dropdown on hover */}
            <div
              className="absolute right-0 top-full mt-2 w-48 rounded-xl p-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0"
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <Link
                href="/dashboard/profile"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors duration-150"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-tertiary)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                }}
              >
                Profile
              </Link>
              <button
                onClick={() => signOut(() => router.push('/'))}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors duration-150"
                style={{ color: 'var(--danger)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent'
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
