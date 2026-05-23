import { SignUp } from '@clerk/nextjs'
import { Star, Zap, Mail, CreditCard } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create Account — MailPersonify',
  description: 'Create your free MailPersonify account. 5 free emails included, no credit card required.',
}

const PERKS = [
  {
    icon: Zap,
    title: '5 Free Emails',
    desc: 'Start personalizing immediately. No card needed.',
  },
  {
    icon: Mail,
    title: 'AI-Powered Personalization',
    desc: 'Our AI reads their site and writes the perfect email.',
  },
  {
    icon: CreditCard,
    title: 'Credits Never Expire',
    desc: "Buy more when you're ready. Use them at your own pace.",
  },
]

const TESTIMONIALS = [
  {
    text: 'My reply rate went from 3% to 18% in the first two weeks. Unreal.',
    author: 'James W.',
    role: 'SDR, ScaleUp Inc.',
  },
  {
    text: "It sounds like I personally researched every prospect. The AI is scarily good.",
    author: 'Aisha M.',
    role: 'Founder, Pitch Perfect',
  },
  {
    text: 'Setup took 30 seconds and my first email landed a call same day.',
    author: 'Leo C.',
    role: 'Account Executive, NovaSaaS',
  },
]

export default function SignUpPage() {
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
              'radial-gradient(ellipse at 70% 30%, rgba(78,205,196,0.2) 0%, transparent 55%), radial-gradient(ellipse at 20% 70%, rgba(108,99,255,0.2) 0%, transparent 55%)',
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
          <div className="flex items-center gap-3 mb-12">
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
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(78,205,196,0.12)',
                  border: '1px solid rgba(78,205,196,0.25)',
                  color: 'var(--accent-secondary)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent-secondary)' }} />
                Free to start
              </span>
            </div>
            <h1
              className="text-4xl xl:text-5xl font-extrabold leading-tight mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              5 free emails.
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                No credit card needed.
              </span>
            </h1>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Join 500+ sales professionals closing more deals with AI-personalized cold emails.
            </p>
          </div>

          {/* Perks */}
          <div className="space-y-3 mb-10">
            {PERKS.map((perk, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{
                  background: 'var(--bg-glass)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(108,99,255,0.12)', color: 'var(--accent-primary)' }}
                >
                  <perk.icon size={18} />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                    {perk.title}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {perk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="space-y-3">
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
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={11} fill="#F59E0B" style={{ color: '#F59E0B' }} />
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
              Create your account
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              5 free emails · No credit card required
            </p>
          </div>

          <SignUp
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
