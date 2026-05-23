'use client'

import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Globe,
  Search,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Mail,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { toast } from 'sonner'

interface EmailRecord {
  id: string
  prospect_url: string
  offer: string
  tone: string
  subject_line: string
  email_body: string
  created_at: string
}

const TONE_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  friendly:     { bg: 'rgba(255,255,255,0.06)', color: 'var(--accent-secondary)', label: '😊 Friendly' },
  professional: { bg: 'rgba(255,255,255,0.08)', color: 'var(--text-primary)',   label: '💼 Professional' },
  direct:       { bg: 'rgba(245,158,11,0.08)', color: 'var(--warning)',          label: '⚡ Direct' },
}

const PAGE_SIZE = 10

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString()
}

function SkeletonCard() {
  return (
    <div
      className="p-5 rounded-2xl space-y-3"
      style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)' }}
    >
      <div className="skeleton h-4 w-3/4 rounded-lg" />
      <div className="skeleton h-3 w-1/2 rounded-lg" />
      <div className="skeleton h-3 w-full rounded-lg" />
      <div className="skeleton h-3 w-4/5 rounded-lg" />
    </div>
  )
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="text-center py-20">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: 'var(--text-muted)',
        }}
      >
        <Mail size={36} />
      </div>
      <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
        {hasFilters ? 'No emails match your filter' : 'No emails yet'}
      </h3>
      <p className="text-sm mb-8 max-w-xs mx-auto" style={{ color: 'var(--text-secondary)' }}>
        {hasFilters
          ? 'Try a different search or tone filter.'
          : "You haven't generated any emails yet. Start now and watch the magic happen."}
      </p>
      {!hasFilters && (
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
          style={{
            background: 'var(--accent-primary)',
            color: '#050505',
            boxShadow: '0 0 24px var(--accent-glow)',
          }}
        >
          Generate Your First Email →
        </Link>
      )}
    </div>
  )
}

function EmailCard({ email }: { email: EmailRecord }) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const toneStyle = TONE_STYLES[email.tone] || TONE_STYLES.professional
  const displayUrl = email.prospect_url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]

  const handleCopy = async () => {
    const text = `Subject: ${email.subject_line}\n\n${email.email_body}`
    await navigator.clipboard.writeText(text)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
      }}
    >
      {/* Card summary row */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          {/* Globe icon */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}
          >
            <Globe size={16} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* URL + tone + time */}
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <a
                href={email.prospect_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium transition-colors duration-150 hover:underline"
                style={{ color: 'var(--accent-secondary)' }}
                onClick={e => e.stopPropagation()}
              >
                {displayUrl}
              </a>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ background: toneStyle.bg, color: toneStyle.color }}
              >
                {toneStyle.label}
              </span>
              <span className="text-xs ml-auto hidden sm:block" style={{ color: 'var(--text-muted)' }}>
                {relativeTime(email.created_at)}
              </span>
            </div>

            {/* Subject */}
            <p className="text-sm font-semibold mb-1 truncate" style={{ color: 'var(--text-primary)' }}>
              {email.subject_line}
            </p>

            {/* Body preview */}
            {!expanded && (
              <p
                className="text-xs leading-relaxed"
                style={{
                  color: 'var(--text-secondary)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {email.email_body}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
            <button
              onClick={handleCopy}
              aria-label="Copy email"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
              style={
                copied
                  ? { background: 'rgba(34,197,94,0.12)', color: 'var(--success)' }
                  : { background: 'var(--bg-tertiary)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
              }
              onMouseEnter={e => {
                if (!copied) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
              }}
              onMouseLeave={e => {
                if (!copied) (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <button
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? 'Collapse' : 'Expand'}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: 'var(--bg-tertiary)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
              }}
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div
          className="px-5 pb-5 pt-0 space-y-4"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="pt-4">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
              Subject Line
            </p>
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {email.subject_line}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
              Email Body
            </p>
            <p
              className="text-sm leading-relaxed whitespace-pre-wrap"
              style={{ color: 'var(--text-secondary)' }}
            >
              {email.email_body}
            </p>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {relativeTime(email.created_at)} · {email.prospect_url}
          </p>
        </div>
      )}
    </div>
  )
}

export default function HistoryPage() {
  const [emails, setEmails] = useState<EmailRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [toneFilter, setToneFilter] = useState<string>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch('/api/history')
      .then(r => r.json())
      .then(d => setEmails(d.emails || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return emails.filter(e => {
      const matchTone = toneFilter === 'all' || e.tone === toneFilter
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        e.prospect_url.toLowerCase().includes(q) ||
        e.subject_line.toLowerCase().includes(q) ||
        e.email_body.toLowerCase().includes(q)
      return matchTone && matchSearch
    })
  }, [emails, search, toneFilter])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const hasFilters = search.trim() !== '' || toneFilter !== 'all'

  // Reset page on filter change
  useEffect(() => { setPage(1) }, [search, toneFilter])

  return (
    <div
      className="min-h-screen px-4 sm:px-8 py-0 animate-fadeInUp"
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
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: 'var(--bg-tertiary)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
            }}
          >
            <ArrowLeft size={15} />
          </Link>
          <div>
            <h1 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              Email History
            </h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {loading ? '...' : `${emails.length} emails generated`}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto pb-8">
        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by URL or subject line..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl"
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--border-accent)'
                e.target.style.boxShadow = '0 0 0 3px var(--accent-glow)'
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--border-subtle)'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          {/* Tone filter pills */}
          <div className="flex gap-2">
            {['all', 'friendly', 'professional', 'direct'].map(tone => (
              <button
                key={tone}
                onClick={() => setToneFilter(tone)}
                className="px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all duration-200"
                style={
                  toneFilter === tone
                    ? {
                        background: 'var(--accent-primary)',
                        color: '#050505',
                        boxShadow: '0 0 12px var(--accent-glow)',
                      }
                    : {
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }
                }
              >
                {tone === 'all' ? 'All' : tone}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : paginated.length === 0 ? (
          <EmptyState hasFilters={hasFilters} />
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {paginated.map(email => (
                <EmailCard key={email.id} email={email} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of{' '}
                  {filtered.length}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200"
                      style={
                        page === i + 1
                          ? { background: 'var(--accent-primary)', color: '#fff' }
                          : {
                              background: 'var(--bg-secondary)',
                              color: 'var(--text-secondary)',
                              border: '1px solid var(--border-subtle)',
                            }
                      }
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
