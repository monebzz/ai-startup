'use client'

import { useEffect, useState } from 'react'
import { useUser, useClerk } from '@clerk/nextjs'
import {
  Mail,
  Zap,
  Calendar,
  Target,
  AlertTriangle,
  CreditCard,
  ExternalLink,
} from 'lucide-react'

interface Stats {
  totalEmails: number
  credits: number
  mostUsedTone: string
}

interface Transaction {
  id: string
  created_at: string
  pack_name: string
  credits_added: number
  amount_paid: number
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType
  label: string
  value: string | number
  color?: string
}) {
  return (
    <div
      className="p-5 rounded-2xl transition-all duration-200"
      style={{
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'
        ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
        ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: color ? `${color}18` : 'rgba(255,255,255,0.06)',
          color: color || 'var(--accent-primary)',
        }}
      >
        <Icon size={18} />
      </div>
      <p className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
        {value}
      </p>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        {label}
      </p>
    </div>
  )
}

export default function ProfilePage() {
  const { user, isLoaded } = useUser()
  const { openUserProfile } = useClerk()
  const [stats, setStats] = useState<Stats | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loadingStats, setLoadingStats] = useState(true)

  const firstName = user?.firstName || 'User'
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '—'

  useEffect(() => {
    if (!isLoaded || !user) return

    Promise.all([
      fetch('/api/credits').then(r => r.json()),
      fetch('/api/history').then(r => r.json()),
    ])
      .then(([creditsData, historyData]) => {
        const emails: { tone: string }[] = historyData.emails || []
        const toneCount: Record<string, number> = {}
        emails.forEach(e => {
          toneCount[e.tone] = (toneCount[e.tone] || 0) + 1
        })
        const mostUsedTone =
          Object.entries(toneCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'

        setStats({
          totalEmails: emails.length,
          credits: creditsData.credits ?? 0,
          mostUsedTone:
            mostUsedTone === '—'
              ? '—'
              : mostUsedTone.charAt(0).toUpperCase() + mostUsedTone.slice(1),
        })
      })
      .catch(console.error)
      .finally(() => setLoadingStats(false))

    // Fetch transaction history if available
    fetch('/api/transactions')
      .then(r => r.json())
      .then(d => setTransactions(d.transactions || []))
      .catch(() => {}) // Graceful fallback if endpoint doesn't exist
  }, [isLoaded, user])

  if (!isLoaded) {
    return (
      <div className="px-6 sm:px-8 py-8">
        <div className="space-y-4 max-w-3xl">
          <div className="skeleton h-10 w-48 rounded-xl" />
          <div className="skeleton h-40 w-full rounded-2xl" />
          <div className="skeleton h-32 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  const hasCredits = (stats?.credits ?? 0) > 0
  const badgeLabel = hasCredits ? 'Active' : 'Free'
  const badgeColor = hasCredits ? 'var(--success)' : 'var(--text-muted)'
  const badgeBg = hasCredits ? 'rgba(34,197,94,0.12)' : 'rgba(90,90,112,0.15)'

  return (
    <div
      className="min-h-screen px-4 sm:px-8 py-8 animate-fadeInUp"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-8 h-16 -mx-4 sm:-mx-8 mb-8"
        style={{
          background: 'rgba(15,15,17,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <h1 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Profile
        </h1>
      </header>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* ── Section 1: Account Info ── */}
        <section
          className="p-6 rounded-2xl"
          style={{
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <h2 className="text-base font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
            Your Account
          </h2>
          <div className="flex items-start gap-5">
            {/* Avatar */}
            <div className="flex-shrink-0">
              {user?.imageUrl ? (
                <img
                  src={user.imageUrl}
                  alt={firstName}
                  className="w-20 h-20 rounded-2xl"
                  style={{
                    objectFit: 'cover',
                    border: '2px solid var(--accent-primary)',
                    boxShadow: '0 0 20px var(--accent-glow)',
                  }}
                />
              ) : (
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    color: '#050505',
                    border: '2px solid var(--accent-primary)',
                    boxShadow: '0 0 20px var(--accent-glow)',
                  }}
                >
                  {firstName[0]?.toUpperCase()}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-1">
                <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {user?.fullName || firstName}
                </h3>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: badgeBg, color: badgeColor }}
                >
                  {badgeLabel}
                </span>
              </div>
              <p className="text-sm mb-1 truncate" style={{ color: 'var(--text-secondary)' }}>
                {user?.emailAddresses?.[0]?.emailAddress}
              </p>
              <p className="text-xs flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <Calendar size={12} />
                Member since {memberSince}
              </p>

              <button
                onClick={() => openUserProfile()}
                className="mt-4 flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200"
                style={{
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border-accent)'
                  el.style.color = 'var(--text-primary)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border-subtle)'
                  el.style.color = 'var(--text-secondary)'
                }}
              >
                <ExternalLink size={14} />
                Edit Profile
              </button>
            </div>
          </div>
        </section>

        {/* ── Section 2: Usage Stats ── */}
        <section>
          <h2 className="text-base font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
            Usage Stats
          </h2>
          {loadingStats ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton h-28 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon={Mail}
                label="Emails Generated"
                value={stats?.totalEmails ?? 0}
                color="var(--accent-primary)"
              />
              <StatCard
                icon={Zap}
                label="Credits Remaining"
                value={stats?.credits ?? 0}
                color={
                  (stats?.credits ?? 0) > 20
                    ? 'var(--success)'
                    : (stats?.credits ?? 0) >= 5
                    ? 'var(--warning)'
                    : 'var(--danger)'
                }
              />
              <StatCard
                icon={Calendar}
                label="Member Since"
                value={memberSince.split(' ')[0]}
                color="var(--accent-secondary)"
              />
              <StatCard
                icon={Target}
                label="Most Used Tone"
                value={stats?.mostUsedTone ?? '—'}
                color="var(--warning)"
              />
            </div>
          )}
        </section>

        {/* ── Section 3: Credit History ── */}
        <section
          className="p-6 rounded-2xl"
          style={{
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              Credit History
            </h2>
            <a
              href="/dashboard/buy-credits"
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: 'var(--accent-primary)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <CreditCard size={14} />
              Buy More
            </a>
          </div>

          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}
              >
                <CreditCard size={24} />
              </div>
              <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                No purchases yet
              </p>
              <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
                Start with 5 free credits. Buy more when you&apos;re ready.
              </p>
              <a
                href="/dashboard/buy-credits"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  background: 'var(--accent-primary)',
                  color: '#050505',
                  boxShadow: '0 0 20px var(--accent-glow)',
                }}
              >
                <Zap size={15} />
                Buy Credits
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    {['Date', 'Pack', 'Credits', 'Amount'].map(h => (
                      <th
                        key={h}
                        className="text-left py-2 pb-3 font-medium text-xs uppercase tracking-wider"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(tx => (
                    <tr
                      key={tx.id}
                      style={{ borderBottom: '1px solid var(--border-subtle)' }}
                    >
                      <td className="py-3" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(tx.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                        {tx.pack_name}
                      </td>
                      <td className="py-3">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                          style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--accent-primary)' }}
                        >
                          <Zap size={10} />
                          +{tx.credits_added}
                        </span>
                      </td>
                      <td className="py-3 font-semibold" style={{ color: 'var(--text-primary)' }}>
                        ${tx.amount_paid}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* ── Section 4: Danger Zone ── */}
        <section
          className="p-6 rounded-2xl"
          style={{
            background: 'rgba(239,68,68,0.04)',
            border: '1px solid rgba(239,68,68,0.2)',
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
            <h2 className="text-base font-semibold" style={{ color: 'var(--danger)' }}>
              Danger Zone
            </h2>
          </div>
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            Deleting your account is permanent and cannot be undone. All your data will be erased.
          </p>
          <button
            onClick={() => openUserProfile()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{
              background: 'transparent',
              color: 'var(--danger)',
              border: '1px solid rgba(239,68,68,0.4)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'rgba(239,68,68,0.08)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
            }}
          >
            <AlertTriangle size={14} />
            Delete Account
          </button>
        </section>
      </div>
    </div>
  )
}
