'use client'

import { useState } from 'react'
import { Globe, Zap, Loader2, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import EmailOutput from './EmailOutput'

interface EmailResult {
  subject: string
  body: string
  creditsRemaining: number
}

interface EmailGeneratorProps {
  onCreditsChange: () => void
  onOpenPricing: () => void
}

const TONES = ['friendly', 'professional', 'direct'] as const
type Tone = (typeof TONES)[number]

const TONE_LABELS: Record<Tone, string> = {
  friendly: '😊 Friendly',
  professional: '💼 Professional',
  direct: '⚡ Direct',
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export default function EmailGenerator({ onCreditsChange, onOpenPricing }: EmailGeneratorProps) {
  const [url, setUrl] = useState('')
  const [offer, setOffer] = useState('')
  const [tone, setTone] = useState<Tone>('professional')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<EmailResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [urlTouched, setUrlTouched] = useState(false)

  const urlInvalid = urlTouched && url.trim() !== '' && !isValidUrl(url)
  const canSubmit = url.trim() && offer.trim() && !loading

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUrlTouched(true)
    setError(null)

    if (!url.trim()) {
      setError('Please enter a prospect website URL.')
      return
    }
    if (!isValidUrl(url)) {
      setError('Please enter a valid URL (e.g. https://acmecorp.com).')
      return
    }
    if (!offer.trim()) {
      setError('Please describe your offer.')
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, offer, tone }),
      })

      const data = await res.json()

      if (!res.ok) {
        if (res.status === 403) {
          toast.error("You're out of credits. Upgrade to continue.")
          onOpenPricing()
          return
        }
        setError(data.error || 'Something went wrong. Please try again.')
        toast.error('Failed to generate email. Try again.')
        return
      }

      setResult(data)
      onCreditsChange()
      toast.success('Email generated! ✨')
    } catch {
      setError('Network error. Please check your connection and try again.')
      toast.error('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
    setUrl('')
    setOffer('')
    setTone('professional')
    setUrlTouched(false)
  }

  if (result) {
    return (
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="px-6 py-4 flex items-center gap-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <CheckCircle size={18} style={{ color: 'var(--success)' }} />
          <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            Email Generated
          </h2>
          <span
            className="ml-auto text-xs px-2 py-1 rounded-full font-medium"
            style={{ background: 'rgba(34,197,94,0.12)', color: 'var(--success)' }}
          >
            1 credit used
          </span>
        </div>
        <div className="p-6">
          <EmailOutput
            subject={result.subject}
            body={result.body}
            creditsRemaining={result.creditsRemaining}
            onReset={handleReset}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Card header */}
      <div
        className="px-6 py-5"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <h2 className="text-lg font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          Generate Personalized Email
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Paste a prospect&apos;s URL and let AI craft the perfect cold email.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-5">

        {/* URL Field */}
        <div>
          <label
            htmlFor="prospect-url"
            className="block text-sm font-medium mb-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            Prospect Website URL
          </label>
          <div className="relative">
            <Globe
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: urlInvalid ? 'var(--danger)' : 'var(--text-muted)' }}
            />
            <input
              id="prospect-url"
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              onBlur={() => setUrlTouched(true)}
              placeholder="https://theircompany.com"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl transition-all duration-200"
              style={{
                background: 'var(--bg-tertiary)',
                border: `1px solid ${urlInvalid ? 'var(--danger)' : 'var(--border-subtle)'}`,
                color: 'var(--text-primary)',
                outline: 'none',
                boxShadow: urlInvalid ? '0 0 0 3px rgba(239,68,68,0.15)' : 'none',
              }}
              onFocus={e => {
                if (!urlInvalid) {
                  e.target.style.borderColor = 'var(--border-accent)'
                  e.target.style.boxShadow = '0 0 0 3px var(--accent-glow)'
                }
              }}
              onBlurCapture={e => {
                if (!urlInvalid) {
                  e.target.style.borderColor = 'var(--border-subtle)'
                  e.target.style.boxShadow = 'none'
                }
              }}
            />
          </div>
          {urlInvalid && (
            <p className="mt-1.5 text-xs" style={{ color: 'var(--danger)' }}>
              Please enter a valid URL starting with https://
            </p>
          )}
        </div>

        {/* Offer Textarea */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="your-offer"
              className="block text-sm font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              What Are You Offering?
            </label>
            <span className="text-xs" style={{ color: offer.length > 400 ? 'var(--warning)' : 'var(--text-muted)' }}>
              {offer.length}/500
            </span>
          </div>
          <textarea
            id="your-offer"
            value={offer}
            onChange={e => setOffer(e.target.value.slice(0, 500))}
            placeholder="e.g. I help e-commerce brands reduce cart abandonment with AI-powered email flows"
            rows={3}
            className="w-full px-4 py-3 text-sm rounded-xl resize-none transition-all duration-200"
            style={{
              background: 'var(--bg-tertiary)',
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

        {/* Tone — Segmented Control */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
            Email Tone
          </label>
          <div
            className="flex gap-1 p-1 rounded-xl"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)' }}
          >
            {TONES.map(t => (
              <button
                key={t}
                type="button"
                id={`tone-${t}`}
                onClick={() => setTone(t)}
                className="flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200"
                style={
                  tone === t
                    ? {
                        background: 'var(--accent-primary)',
                        color: '#fff',
                        boxShadow: '0 2px 8px var(--accent-glow)',
                      }
                    : {
                        background: 'transparent',
                        color: 'var(--text-muted)',
                      }
                }
                onMouseEnter={e => {
                  if (tone !== t) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                }}
                onMouseLeave={e => {
                  if (tone !== t) (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
                }}
              >
                {TONE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            className="px-4 py-3 rounded-xl text-sm flex items-start gap-2"
            style={{
              background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)',
              color: 'var(--danger)',
            }}
          >
            <span className="mt-0.5">⚠️</span>
            {error}
          </div>
        )}

        {/* Generate Button */}
        <button
          id="generate-email-btn"
          type="submit"
          disabled={!canSubmit}
          className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-200"
          style={{
            background: canSubmit
              ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
              : 'var(--bg-tertiary)',
            color: canSubmit ? '#fff' : 'var(--text-muted)',
            cursor: canSubmit ? 'pointer' : 'not-allowed',
            boxShadow: canSubmit ? '0 0 24px var(--accent-glow)' : 'none',
          }}
          onMouseEnter={e => {
            if (canSubmit) {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.01)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px var(--accent-glow)'
            }
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            if (canSubmit) (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px var(--accent-glow)'
          }}
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Analyzing their website...
            </>
          ) : (
            <>
              <Zap size={16} />
              Generate Email — 1 Credit
            </>
          )}
        </button>
      </form>
    </div>
  )
}
