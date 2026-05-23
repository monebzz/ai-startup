'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { Globe, SlidersHorizontal, Send, Check, Zap, Star } from 'lucide-react'

/* ─── Typing animation hook ─── */
function useTypingEffect(text: string, speed = 28, startDelay = 600) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const delay = setTimeout(() => setStarted(true), startDelay)
    return () => clearTimeout(delay)
  }, [startDelay])

  useEffect(() => {
    if (!started) return
    if (displayed.length >= text.length) return
    const t = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed)
    return () => clearTimeout(t)
  }, [displayed, text, speed, started])

  return displayed
}

/* ─── Pricing plans ─── */
const PLANS = [
  {
    name: 'Starter',
    price: 9,
    credits: 50,
    features: ['50 personalized emails', 'All tones (Friendly, Pro, Direct)', 'Email history'],
    cta: 'Get Started',
    highlighted: false,
    priceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || 'price_starter',
  },
  {
    name: 'Pro',
    price: 19,
    credits: 150,
    features: ['150 personalized emails', 'Everything in Starter', 'Priority support', 'Bulk mode (coming soon)'],
    cta: 'Get Pro',
    highlighted: true,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || 'price_pro',
  },
  {
    name: 'Agency',
    price: 49,
    credits: 500,
    features: ['500 personalized emails', 'Everything in Pro', 'Dedicated onboarding'],
    cta: 'Get Agency',
    highlighted: false,
    priceId: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || 'price_agency',
  },
]

/* ─── Scroll-aware navbar ─── */
function LandingNavbar({ isLoggedIn, userImage, firstName }: { isLoggedIn: boolean; userImage?: string; firstName?: string }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(5,5,5,0.92)' : 'rgba(5,5,5,0.6)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-transform duration-200 group-hover:scale-110"
            style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
          >
            M
          </div>
          <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
          </span>
        </Link>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { label: 'Features', id: 'features' },
            { label: 'How It Works', id: 'how-it-works' },
            { label: 'Pricing', id: 'pricing' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--text-primary)')}
              onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--text-secondary)')}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <div className="hidden sm:flex items-center gap-2">
                {userImage ? (
                  <img src={userImage} alt="avatar" className="w-7 h-7 rounded-full" />
                ) : (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{ background: 'var(--accent-primary)', color: '#050505' }}
                  >
                    {firstName?.[0]?.toUpperCase()}
                  </div>
                )}
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{firstName}</span>
              </div>
              <Link
                href="/dashboard"
                className="text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                style={{
                  background: 'var(--accent-primary)',
                  color: '#050505',
                  boxShadow: '0 0 20px var(--accent-glow)',
                }}
              >
                Go to Dashboard →
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-sm font-medium px-4 py-2 rounded-xl border transition-all duration-200"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'var(--text-primary)'
                  el.style.borderColor = 'var(--border-accent)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'var(--text-secondary)'
                  el.style.borderColor = 'var(--border-subtle)'
                }}
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                id="nav-start-free"
                className="text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                style={{
                  background: 'var(--accent-primary)',
                  color: '#050505',
                  boxShadow: '0 0 20px var(--accent-glow)',
                }}
              >
                Start Free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

/* ─── Hero Mockup ─── */
function HeroMockup() {
  const typedUrl = useTypingEffect('https://acmecorp.com', 35, 800)
  const typedOffer = useTypingEffect('I help SaaS companies reduce churn by 30%...', 22, 1800)

  return (
    <div
      className="animate-float relative w-full max-w-[460px] rounded-2xl overflow-hidden"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 40px var(--accent-glow)',
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          mailpersonify.com/dashboard
        </span>
      </div>

      <div className="p-5 space-y-4">
        {/* URL field */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--text-muted)' }}>
            Prospect Website URL
          </label>
          <div
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-mono"
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-accent)',
              color: 'var(--accent-secondary)',
            }}
          >
            <Globe size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            {typedUrl}
            <span className="animate-blink" style={{ color: 'var(--accent-primary)', marginLeft: -2 }}>|</span>
          </div>
        </div>

        {/* Offer field */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--text-muted)' }}>
            Your Offer
          </label>
          <div
            className="px-3 py-2.5 rounded-xl text-xs leading-relaxed min-h-[56px]"
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {typedOffer}
            {typedOffer.length < 44 && <span className="animate-blink" style={{ color: 'var(--accent-primary)' }}>|</span>}
          </div>
        </div>

        {/* Tone buttons */}
        <div className="flex gap-2">
          {['Friendly', 'Professional', 'Direct'].map((t, i) => (
            <button
              key={t}
              className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={
                i === 1
                  ? { background: 'var(--accent-primary)', color: '#050505' }
                  : { background: 'var(--bg-tertiary)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
              }
            >
              {t}
            </button>
          ))}
        </div>

        {/* Generate button */}
        <button
          className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          style={{
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            color: '#050505',
          }}
        >
          <Zap size={14} />
          Generate Email — 1 Credit
        </button>
      </div>
    </div>
  )
}

/* ─── Demo typing card ─── */
const DEMO_EMAIL = `Hey Sarah,

Noticed Acme just shipped the self-serve tier last week — congrats on that. Most SaaS teams see a 25-30% drop-off in week-1 onboarding at that stage.

We built an AI layer that cuts that in half for teams like yours. Would a 15-min walk-through be worth it?

— Alex`

function DemoCard() {
  const typed = useTypingEffect(DEMO_EMAIL, 14, 400)
  return (
    <div
      className="rounded-2xl p-5 flex-1 min-h-[260px]"
      style={{
        background: 'rgba(34,197,94,0.04)',
        border: '1px solid rgba(34,197,94,0.25)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span
          className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full"
          style={{ background: 'rgba(34,197,94,0.12)', color: 'var(--success)' }}
        >
          ✅ MailPersonify Email
        </span>
      </div>
      <p className="text-xs font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>
        Subject:{' '}
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
          Loved your new self-serve tier — quick idea
        </span>
      </p>
      <p
        className="text-sm leading-relaxed whitespace-pre-line"
        style={{ color: 'var(--text-secondary)' }}
      >
        {typed}
        {typed.length < DEMO_EMAIL.length && (
          <span className="animate-blink" style={{ color: 'var(--accent-primary)' }}>|</span>
        )}
      </p>
    </div>
  )
}

/* ─── Main Page ─── */
export default function LandingPage() {
  const { user, isLoaded } = useUser()
  const [credits, setCredits] = useState<number | null>(null)

  useEffect(() => {
    if (!isLoaded || !user) return
    fetch('/api/credits')
      .then(r => r.json())
      .then(d => setCredits(d.credits ?? null))
      .catch(() => {})
  }, [isLoaded, user])

  const isLoggedIn = isLoaded && !!user

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Animated mesh blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="mesh-blob-1" style={{ top: '-10%', left: '-5%' }} />
        <div className="mesh-blob-2" style={{ bottom: '10%', right: '-8%' }} />
        <div
          className="mesh-blob-1"
          style={{ top: '40%', right: '20%', width: 400, height: 400, opacity: 0.6, animationDelay: '-8s' }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Navbar */}
      <LandingNavbar
        isLoggedIn={isLoggedIn}
        userImage={user?.imageUrl}
        firstName={user?.firstName || undefined}
      />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left — copy */}
          <div className="flex-1 text-center lg:text-left animate-fadeInUp">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
              style={{
                background: 'rgba(108,99,255,0.1)',
                border: '1px solid rgba(108,99,255,0.25)',
                color: 'var(--accent-primary)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: 'var(--accent-primary)' }}
              />
              Powered by Groq AI · No credit card required
            </div>

            <h1
              className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              Write Cold Emails That
              <br />
              <span className="gradient-text">Actually Get Replies</span>
              <br />
              In Seconds.
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              Paste any website URL. Our AI reads it, understands it, and writes a
              personalized cold email that sounds like you spent an hour researching them.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <Link
                href={isLoggedIn ? '/dashboard' : '/sign-up'}
                id="hero-cta-primary"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: 'var(--accent-primary)',
                  color: '#050505',
                  boxShadow: '0 0 32px var(--accent-glow)',
                }}
              >
                <Zap size={18} />
                {isLoggedIn ? 'Go to Dashboard' : 'Start For Free — 5 Emails on Us'}
              </Link>
              <button
                id="hero-cta-demo"
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all duration-200 hover:scale-[1.01]"
                style={{
                  background: 'var(--bg-glass)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                See It In Action
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {['#FFFFFF', '#E5E5E5', '#A3A3A3', '#525252'].map((c, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                    style={{ background: c, borderColor: 'var(--bg-primary)', color: i < 2 ? '#050505' : '#FFFFFF' }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#F59E0B" style={{ color: '#F59E0B' }} />
                  ))}
                </div>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Trusted by <strong style={{ color: 'var(--text-secondary)' }}>500+</strong> sales professionals
                </span>
              </div>
            </div>
          </div>

          {/* Right — app mockup */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <HeroMockup />
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section id="how-it-works" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent-primary)' }}
            >
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              From URL to Email in 3 Steps
            </h2>
          </div>

          <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: Globe,
                title: 'Paste Their Website',
                desc: "Drop in your prospect's URL. Our AI scrapes and analyzes their content, products, and recent news in real time.",
              },
              {
                step: '02',
                icon: SlidersHorizontal,
                title: 'Choose Your Tone',
                desc: 'Pick Friendly, Professional, or Direct. Tell us what you offer in one sentence. That\'s it.',
              },
              {
                step: '03',
                icon: Send,
                title: 'Copy & Send',
                desc: 'Your hyper-personalized email is ready in seconds. Copy it, paste it, and start getting replies.',
              },
            ].map(item => (
              <div
                key={item.step}
                className="relative p-6 rounded-2xl group transition-all duration-200 cursor-default"
                style={{
                  background: 'var(--bg-glass)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border-subtle)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-4px)'
                  el.style.boxShadow = '0 16px 48px rgba(108,99,255,0.15)'
                  el.style.borderColor = 'var(--border-accent)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = 'none'
                  el.style.borderColor = 'var(--border-subtle)'
                }}
              >
                <span
                  className="absolute top-4 right-5 text-sm font-mono font-bold"
                  style={{ color: 'var(--border-accent)' }}
                >
                  {item.step}
                </span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: 'rgba(108,99,255,0.12)',
                    border: '1px solid rgba(108,99,255,0.2)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <item.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ DEMO — SEE THE DIFFERENCE ═══════════ */}
      <section id="demo" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Live Demo
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              See The Difference
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Same prospect. Completely different results.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Generic email */}
            <div
              className="rounded-2xl p-5 flex-1"
              style={{ background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.2)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full"
                  style={{ background: 'rgba(239,68,68,0.12)', color: 'var(--danger)' }}
                >
                  ❌ Generic Email
                </span>
              </div>
              <p className="text-xs font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>
                Subject:{' '}
                <span style={{ color: 'var(--text-primary)' }}>Quick question about your business</span>
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Hi there,
                <br /><br />
                I hope this email finds you well. I wanted to reach out about our amazing software that
                helps businesses grow. We have helped many companies increase revenue by up to 40%. Would
                you be interested in a quick demo call this week?
                <br /><br />
                Best regards,
                <br />
                [Name]
              </p>
            </div>

            {/* MailPersonify email */}
            <DemoCard />
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent-primary)' }}
            >
              Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Simple Credit Packs. No Subscriptions.
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Buy what you need. Use it forever. No monthly fees.
            </p>
          </div>

          {/* Conditional: user already has credits → show top-up message */}
          {isLoaded && user && credits !== null && credits > 5 ? (
            <div
              className="max-w-xl mx-auto text-center p-8 rounded-2xl"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-accent)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Zap size={40} className="mx-auto mb-4" style={{ color: 'var(--accent-primary)' }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                You have{' '}
                <span style={{ color: 'var(--accent-primary)' }}>{credits} credits</span> remaining
              </h3>
              <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                Running low? Top up anytime — no subscription needed.
              </p>
              <Link
                href="/dashboard?buy=pro"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-[1.02]"
                style={{ background: 'var(--accent-primary)', color: '#050505', boxShadow: '0 0 24px var(--accent-glow)' }}
              >
                Buy More Credits
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PLANS.map(plan => (
                <div
                  key={plan.name}
                  id={`pricing-${plan.name.toLowerCase()}`}
                  className="relative rounded-2xl p-6 transition-all duration-200"
                  style={
                    plan.highlighted
                      ? {
                          background: 'linear-gradient(145deg, rgba(108,99,255,0.15), rgba(78,205,196,0.08))',
                          border: '1px solid var(--border-accent)',
                          boxShadow: '0 0 40px rgba(108,99,255,0.2)',
                        }
                      : {
                          background: 'var(--bg-glass)',
                          border: '1px solid var(--border-subtle)',
                          backdropFilter: 'blur(12px)',
                        }
                  }
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'scale(1.02)'
                    if (!plan.highlighted) el.style.boxShadow = '0 8px 32px rgba(108,99,255,0.12)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'scale(1)'
                    if (!plan.highlighted) el.style.boxShadow = 'none'
                  }}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full"
                        style={{
                          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                          color: '#fff',
                          boxShadow: '0 0 16px var(--accent-glow)',
                        }}
                      >
                        ✨ MOST POPULAR
                      </span>
                    </div>
                  )}

                  <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                      ${plan.price}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>one-time</span>
                  </div>
                  <p className="text-sm font-medium mb-5" style={{ color: 'var(--accent-secondary)' }}>
                    {plan.credits} Credits · ~{plan.credits} personalized emails
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Check
                          size={15}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: 'var(--success)' }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={isLoggedIn ? `/dashboard?buy=${plan.name.toLowerCase()}` : '/sign-up'}
                    id={`pricing-cta-${plan.name.toLowerCase()}`}
                    className="block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02]"
                    style={
                      plan.highlighted
                        ? {
                            background: 'var(--accent-primary)',
                            color: '#050505',
                            boxShadow: '0 0 20px var(--accent-glow)',
                          }
                        : {
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-subtle)',
                          }
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer
        className="relative py-12 px-4 sm:px-6 lg:px-8"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs"
              style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
            >
              M
            </div>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
            </span>
            <span className="text-sm ml-2" style={{ color: 'var(--text-muted)' }}>
              — Cold emails that convert.
            </span>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Contact'].map(item => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-sm transition-colors duration-150"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--text-secondary)')}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--text-muted)')}
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Built with */}
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Built with ❤️ using{' '}
            <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Groq AI</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
