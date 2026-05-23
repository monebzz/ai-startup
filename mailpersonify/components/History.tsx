'use client'

import { useEffect, useState } from 'react'
import { Globe, Copy, Check, ChevronDown, ChevronUp, Mail } from 'lucide-react'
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

interface HistoryProps {
  limit?: number
}

const TONE_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  friendly:     { bg: 'rgba(255,255,255,0.06)',  color: 'var(--accent-secondary)', label: 'Friendly' },
  professional: { bg: 'rgba(255,255,255,0.08)',  color: 'var(--text-primary)',   label: 'Professional' },
  direct:       { bg: 'rgba(245,158,11,0.08)',  color: 'var(--warning)',          label: 'Direct' },
}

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

export default function History({ limit }: HistoryProps) {
  const [emails, setEmails] = useState<EmailRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const url = limit ? `/api/history?limit=${limit}` : '/api/history'
        const res = await fetch(url)
        const data = await res.json()
        setEmails(data.emails || [])
      } catch {
        console.error('Failed to fetch history')
      } finally {
        setLoading(false)
      }
    }
    fetchHistory()
  }, [limit])

  const handleCopy = async (email: EmailRecord) => {
    const text = `Subject: ${email.subject_line}\n\n${email.email_body}`
    await navigator.clipboard.writeText(text)
    setCopiedId(email.id)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopiedId(null), 2000)
  }

  /* Skeleton loading */
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(limit || 3)].map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="skeleton h-4 w-2/3 rounded-lg mb-2" />
            <div className="skeleton h-3 w-1/3 rounded-lg" />
          </div>
        ))}
      </div>
    )
  }

  /* Empty state */
  if (emails.length === 0) {
    return (
      <div
        className="text-center py-12 rounded-2xl"
        style={{
          background: 'var(--bg-glass)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}
        >
          <Mail size={24} />
        </div>
        <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
          No emails generated yet
        </p>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Generate your first email above to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {emails.map(email => {
        const toneStyle = TONE_STYLES[email.tone] || TONE_STYLES.professional
        const isExpanded = expanded === email.id
        const isCopied = copiedId === email.id
        const displayUrl = email.prospect_url
          .replace(/^https?:\/\/(www\.)?/, '')
          .split('/')[0]

        return (
          <div
            key={email.id}
            className="rounded-2xl overflow-hidden transition-all duration-200"
            style={{
              background: 'var(--bg-glass)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
            }}
          >
            {/* Summary row */}
            <div
              className="flex items-center gap-3 p-4 cursor-pointer select-none"
              onClick={() => setExpanded(isExpanded ? null : email.id)}
            >
              {/* Globe icon */}
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}
              >
                <Globe size={14} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {email.subject_line}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs" style={{ color: 'var(--accent-secondary)' }}>
                    {displayUrl}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: toneStyle.bg, color: toneStyle.color }}
                  >
                    {toneStyle.label}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {relativeTime(email.created_at)}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={e => {
                    e.stopPropagation()
                    handleCopy(email)
                  }}
                  aria-label="Copy email"
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={
                    isCopied
                      ? { background: 'rgba(34,197,94,0.12)', color: 'var(--success)' }
                      : { background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }
                  }
                >
                  {isCopied ? <Check size={13} /> : <Copy size={13} />}
                </button>
                <div style={{ color: 'var(--text-muted)' }}>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </div>
            </div>

            {/* Expanded */}
            {isExpanded && (
              <div
                className="px-4 pb-4 space-y-3"
                style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}
              >
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-widest mb-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Email Body
                  </p>
                  <p
                    className="text-sm leading-relaxed whitespace-pre-wrap"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {email.email_body}
                  </p>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
