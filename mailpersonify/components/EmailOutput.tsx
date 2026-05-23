'use client'

import { useState } from 'react'
import { Copy, Check, RotateCcw, Zap } from 'lucide-react'
import { toast } from 'sonner'

interface EmailOutputProps {
  subject: string
  body: string
  creditsRemaining: number
  onReset: () => void
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-all duration-200"
      style={
        copied
          ? {
              background: 'rgba(34,197,94,0.12)',
              color: 'var(--success)',
              border: '1px solid rgba(34,197,94,0.2)',
            }
          : {
              background: 'var(--bg-tertiary)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }
      }
      onMouseEnter={e => {
        if (!copied) {
          (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
          ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'
        }
      }}
      onMouseLeave={e => {
        if (!copied) {
          (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
          ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
        }
      }}
    >
      {copied ? (
        <>
          <Check size={12} className="animate-checkBounce" />
          Copied!
        </>
      ) : (
        <>
          <Copy size={12} />
          Copy
        </>
      )}
    </button>
  )
}

export default function EmailOutput({ subject, body, creditsRemaining, onReset }: EmailOutputProps) {
  const wordCount = body.trim().split(/\s+/).filter(Boolean).length

  return (
    <div className="space-y-4 animate-slideInBottom">
      {/* Subject Line */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--text-muted)' }}
          >
            Subject Line
          </span>
          <CopyButton text={subject} label="subject line" />
        </div>
        <div className="px-4 py-3">
          <p className="text-base font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
            {subject}
          </p>
        </div>
      </div>

      {/* Email Body */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--text-muted)' }}
          >
            Email Body
          </span>
          <CopyButton text={body} label="email body" />
        </div>
        <div className="px-4 py-4">
          <p
            className="text-sm leading-relaxed whitespace-pre-wrap"
            style={{ color: 'var(--text-secondary)' }}
          >
            {body}
          </p>
        </div>
        <div
          className="px-4 py-2.5 flex items-center justify-between"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {wordCount} words
          </span>
          <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
            <Zap size={11} style={{ color: 'var(--accent-primary)' }} />
            1 credit used ·{' '}
            <span
              style={{
                color:
                  creditsRemaining > 20
                    ? 'var(--success)'
                    : creditsRemaining >= 5
                    ? 'var(--warning)'
                    : 'var(--danger)',
                fontWeight: 600,
              }}
            >
              {creditsRemaining}
            </span>{' '}
            remaining
          </span>
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={onReset}
        id="generate-another-btn"
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200"
        style={{
          background: 'transparent',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-subtle)',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement
          el.style.background = 'var(--bg-glass)'
          el.style.color = 'var(--text-primary)'
          el.style.borderColor = 'var(--border-accent)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement
          el.style.background = 'transparent'
          el.style.color = 'var(--text-secondary)'
          el.style.borderColor = 'var(--border-subtle)'
        }}
      >
        <RotateCcw size={15} />
        ✨ Generate Another
      </button>
    </div>
  )
}
