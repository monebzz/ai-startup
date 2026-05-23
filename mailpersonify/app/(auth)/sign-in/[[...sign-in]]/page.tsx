import { SignIn } from '@clerk/nextjs'
import { Star, Zap } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign In — MailPersonify',
  description: 'Sign in to your MailPersonify account and start generating personalized cold emails.',
}

const TESTIMONIALS = [
  {
    text: 'MailPersonify saved me hours every week. My reply rate tripled in the first month.',
    author: 'Sarah K.',
    role: 'Head of Sales, TechFlow',
  },
  {
    text: 'I went from 2% to 12% reply rate. The AI actually understands what to say.',
    author: 'Marcus T.',
    role: 'Founder, GrowthLabs',
  },
  {
    text: 'Hands down the best cold outreach tool I\'ve used. Feels like a human wrote every email.',
    author: 'Priya R.',
    role: 'BDR Lead, SaaSify',
  },
]

export default function SignInPage() {
  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--bg-primary)', fontFamily: "'Poppins', sans-serif" }}
    >
      {/* ── LEFT PANEL (60%) ── */}
      <div
        className="hidden lg:flex flex-col justify-center px-12 xl:px-20 relative overflow-hidden"
        style={{ flex: '0 0 58%' }}
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.25) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(78,205,196,0.15) 0%, transparent 50%)',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-40"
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
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                boxShadow: '0 0 24px var(--accent-glow)',
              }}
            >
              M
            </div>
            <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
            </span>
          </div>

          {/* Headline */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={20} style={{ color: 'var(--accent-primary)' }} />
              <span className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: 'var(--accent-primary)' }}
              >
                Welcome back
              </span>
            </div>
            <h1
              className="text-4xl xl:text-5xl font-extrabold leading-tight mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              Cold emails that{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                convert.
              </span>
            </h1>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Sign in and start personalizing at scale.
            </p>
          </div>

          {/* Testimonials */}
          <div className="space-y-4">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl"
                style={{
                  background: 'var(--bg-glass)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={12} fill="#F59E0B" style={{ color: '#F59E0B' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--text-secondary)' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {t.author} · {t.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL (40%) ── */}
      <div
        className="flex-1 flex items-center justify-center px-6 py-12"
        style={{ background: 'var(--bg-secondary)' }}
      >
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
            >
              M
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              Welcome back
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Sign in to your account</p>
          </div>

          <SignIn
            appearance={{
              variables: {
                colorPrimary: '#6C63FF',
                colorBackground: '#111118',
                colorInputBackground: '#1A1A24',
                colorInputText: '#F5F5F7',
                colorText: '#F5F5F7',
                colorTextSecondary: '#A0A0B0',
                borderRadius: '12px',
                fontFamily: 'Poppins, sans-serif',
              },
              elements: {
                card: { background: 'transparent', boxShadow: 'none', padding: 0 },
                headerTitle: { color: '#F5F5F7', fontWeight: '600', fontSize: '1.1rem' },
                headerSubtitle: { color: '#A0A0B0' },
                formButtonPrimary: {
                  backgroundColor: '#6C63FF',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: '600',
                  transition: 'all 200ms ease',
                },
                footerActionLink: { color: '#6C63FF' },
                formFieldInput: {
                  backgroundColor: '#1A1A24',
                  borderColor: 'rgba(255,255,255,0.06)',
                  color: '#F5F5F7',
                  fontFamily: 'Poppins, sans-serif',
                },
                socialButtonsBlockButton: {
                  backgroundColor: '#1A1A24',
                  borderColor: 'rgba(255,255,255,0.08)',
                  color: '#F5F5F7',
                },
                dividerLine: { backgroundColor: 'rgba(255,255,255,0.06)' },
                dividerText: { color: '#5A5A70' },
              },
            }}
          />
        </div>
      </div>
    </div>
  )
}
