'use client'

import { useState, useCallback } from 'react'
import { Check, Zap, Loader2, CreditCard } from 'lucide-react'

const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 9,
    credits: 50,
    priceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || 'price_1Ta9rp397upzQtdtT410WwyP',
    features: ['50 personalized emails', 'All 3 tone modes', 'Email history', 'Credits never expire'],
  },
  {
    name: 'Pro',
    price: 19,
    credits: 150,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || 'price_1Ta9t9397upzQtdtFJS3VJyx',
    highlighted: true,
    features: ['150 personalized emails', 'Everything in Starter', 'Priority support', 'Bulk mode (coming soon)'],
  },
  {
    name: 'Agency',
    price: 49,
    credits: 500,
    priceId: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || 'price_1Ta9u5397upzQtdtp1k1ixDr',
    features: ['500 personalized emails', 'Everything in Pro', 'Dedicated onboarding', 'Agency-scale volume'],
  },
]

export default function BuyCreditsPage() {
  const [loading, setLoading] = useState(false)

  const handleCheckout = useCallback(async (priceId: string) => {
    setLoading(true)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch {
      console.error('Checkout failed')
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <div
      className="min-h-screen px-4 sm:px-8 py-0 animate-fadeInUp"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center h-16 px-6 sm:px-8 -mx-4 sm:-mx-8 mb-8"
        style={{
          background: 'rgba(15,15,17,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <CreditCard size={18} style={{ color: 'var(--accent-primary)' }} />
          <h1 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            Buy Credits
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto pb-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Simple Credit Packs.{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              No Subscriptions.
            </span>
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Buy what you need. Credits never expire. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PRICING_PLANS.map(plan => (
            <div
              key={plan.name}
              className="relative rounded-2xl p-5 transition-all duration-200"
              style={
                plan.highlighted
                  ? {
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                      border: '1px solid var(--border-accent)',
                      boxShadow: '0 0 40px rgba(255,255,255,0.08)',
                    }
                  : {
                      background: 'var(--bg-glass)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid var(--border-subtle)',
                    }
              }
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'scale(1.02)'
                if (!plan.highlighted) el.style.boxShadow = '0 8px 32px rgba(255,255,255,0.04)'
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
                    className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                      color: '#050505',
                      boxShadow: '0 0 16px var(--accent-glow)',
                    }}
                  >
                    ✨ MOST POPULAR
                  </span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                      ${plan.price}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>one-time</span>
                  </div>
                  <p className="text-sm font-medium mt-0.5 flex items-center gap-1" style={{ color: 'var(--accent-secondary)' }}>
                    <Zap size={12} />
                    {plan.credits} credits included
                  </p>
                </div>

                <ul className="space-y-2">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--success)' }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  id={`buy-credits-${plan.name.toLowerCase()}`}
                  onClick={() => handleCheckout(plan.priceId)}
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={
                    plan.highlighted
                      ? { background: 'var(--accent-primary)', color: '#050505', boxShadow: '0 0 20px var(--accent-glow)' }
                      : { background: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }
                  }
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Redirecting...
                    </>
                  ) : (
                    <>
                      <Zap size={14} />
                      Get {plan.credits} Credits
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trust signals */}
        <div className="mt-8 text-center">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            🔒 Payments processed securely by{' '}
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Stripe</span>
            {' · '}
            Credits never expire · Cancel anytime
          </p>
        </div>
      </div>
    </div>
  )
}
