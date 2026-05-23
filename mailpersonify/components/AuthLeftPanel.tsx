'use client'

import { Star, Zap } from 'lucide-react'

interface AuthLeftPanelProps {
  mode: 'sign-in' | 'sign-up'
}

const TESTIMONIALS = [
  {
    text: 'Booked 3 meetings in my first week.',
    author: 'Sarah K.',
    role: 'Sales Lead',
  },
  {
    text: 'Response rates went from 2% to 14%.',
    author: 'James R.',
    role: 'Founder',
  },
  {
    text: 'This is what cold outreach should feel like.',
    author: 'Priya M.',
    role: 'SDR',
  },
]

export default function AuthLeftPanel({ mode }: AuthLeftPanelProps) {
  const isSignUp = mode === 'sign-up'

  return (
    <div
      className="hidden lg:flex flex-col justify-center px-12 xl:px-20 relative overflow-hidden"
      style={{
        flex: '0 0 50%',
        background: 'var(--bg-primary)',
        borderRight: '1px solid var(--border-subtle)',
      }}
    >
      {/* Animated background blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full animate-pulse pointer-events-none"
        style={{
          background: 'var(--accent-primary)',
          opacity: 0.05,
          filter: 'blur(100px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full animate-pulse pointer-events-none"
        style={{
          background: 'var(--accent-secondary)',
          opacity: 0.03,
          filter: 'blur(80px)',
          animationDelay: '1.5s',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-lg">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-16">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: '#050505',
              boxShadow: '0 0 24px var(--accent-glow)',
            }}
          >
            M
          </div>
          <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
          </span>
        </div>

        {/* Headline & Subtext */}
        <div className="mb-10">
          <h1
            className="text-4xl xl:text-5xl font-extrabold leading-tight mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {isSignUp ? (
              <>
                Start writing emails<br />
                that{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  get replies.
                </span>
              </>
            ) : (
              <>
                Welcome back to<br />
                Mail
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Personify
                </span>
              </>
            )}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {isSignUp
              ? '5 free emails. No credit card. Cancel anytime.'
              : "Your prospects are waiting. Let's craft some emails."}
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {['⚡ AI-Powered', '🎯 Personalized', '🚀 Instant'].map(pill => (
            <span
              key={pill}
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Testimonials */}
        <div className="space-y-3.5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="p-4 rounded-xl"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={11} fill="#F59E0B" style={{ color: '#F59E0B' }} />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--text-secondary)' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                — {t.author}, {t.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
