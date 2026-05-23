'use client'

import { useState, useEffect, Suspense, useCallback } from 'react'
import { useUser } from '@clerk/nextjs'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, X, Zap } from 'lucide-react'
import EmailGenerator from '@/components/EmailGenerator'
import History from '@/components/History'
import CreditsBadge from '@/components/CreditsBadge'
import PricingCard from '@/components/PricingCard'

const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 9,
    credits: 50,
    priceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || 'price_1Ta9rp397upzQtdtT410WwyP',
    features: ['50 personalized emails', 'All 3 tone modes', 'Email history'],
  },
  {
    name: 'Pro',
    price: 19,
    credits: 150,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || 'price_1Ta9t9397upzQtdtFJS3VJyx',
    highlighted: true,
    features: ['150 personalized emails', 'All 3 tone modes', 'Full history', 'Priority generation'],
  },
  {
    name: 'Agency',
    price: 49,
    credits: 500,
    priceId: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || 'price_1Ta9u5397upzQtdtp1k1ixDr',
    features: ['500 personalized emails', 'All 3 tone modes', 'Bulk outreach ready'],
  },
]

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

/* ── Success Banner ── */
function SuccessBanner() {
  const searchParams = useSearchParams()
  const [visible, setVisible] = useState(true)
  if (searchParams.get('success') !== 'true' || !visible) return null
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm font-medium animate-fadeInUp"
      style={{
        background: 'rgba(34,197,94,0.08)',
        border: '1px solid rgba(34,197,94,0.2)',
        color: 'var(--success)',
      }}
    >
      <CheckCircle size={16} />
      Payment successful! Your credits have been added.
      <button
        onClick={() => setVisible(false)}
        className="ml-auto"
        style={{ color: 'var(--success)', opacity: 0.7 }}
      >
        <X size={14} />
      </button>
    </div>
  )
}

/* ── Purchase handler (redirect from landing page pricing) ── */
function PurchaseHandler({ onCheckout }: { onCheckout: (priceId: string) => void }) {
  const searchParams = useSearchParams()
  useEffect(() => {
    const buyParam = searchParams.get('buy')
    if (!buyParam) return
    const plan = PRICING_PLANS.find(p => p.name.toLowerCase() === buyParam.toLowerCase())
    if (plan) onCheckout(plan.priceId)
  }, [searchParams, onCheckout])
  return null
}

/* ── Pricing Modal ── */
function PricingModal({
  open,
  onClose,
  onCheckout,
  loading,
}: {
  open: boolean
  onClose: () => void
  onCheckout: (priceId: string) => void
  loading: boolean
}) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 animate-fadeInUp"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Get More Credits
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              One-time purchase · No subscriptions · Credits never expire
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: 'var(--bg-tertiary)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING_PLANS.map(plan => (
            <PricingCard
              key={plan.name}
              {...plan}
              onSelect={onCheckout}
              loading={loading}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Stripe loading overlay ── */
function StripeLoadingOverlay() {
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          boxShadow: '0 0 32px var(--accent-glow)',
        }}
      >
        <Zap size={24} color="#fff" />
      </div>
      <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
        Redirecting to secure checkout...
      </p>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Powered by Stripe
      </p>
    </div>
  )
}

/* ── Main Dashboard Content ── */
function DashboardContent() {
  const { user, isLoaded } = useUser()
  const [creditsRefreshKey, setCreditsRefreshKey] = useState(0)
  const [showPricing, setShowPricing] = useState(false)
  const [stripeLoading, setStripeLoading] = useState(false)
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0)

  const firstName =
    user?.firstName ||
    user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] ||
    'there'

  const handleCreditsChange = () => {
    setCreditsRefreshKey(k => k + 1)
    setHistoryRefreshKey(k => k + 1)
  }

  const handleCheckout = useCallback(async (priceId: string) => {
    setStripeLoading(true)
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
      setStripeLoading(false)
    }
  }, [])

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Auto-trigger checkout from URL param */}
      <Suspense fallback={null}>
        <PurchaseHandler onCheckout={handleCheckout} />
      </Suspense>

      {/* Top Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-8 h-16"
        style={{
          background: 'rgba(17,17,24,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <h1 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Dashboard
        </h1>
        <div className="flex items-center gap-4">
          <CreditsBadge
            refreshKey={creditsRefreshKey}
            onOpenPricing={() => setShowPricing(true)}
          />
          <span className="text-sm hidden sm:block" style={{ color: 'var(--text-secondary)' }}>
            {getGreeting()},{' '}
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {isLoaded ? firstName : '...'}
            </span>{' '}
            👋
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-4 sm:px-8 py-8 max-w-3xl mx-auto">
        {/* Success banner */}
        <Suspense fallback={null}>
          <SuccessBanner />
        </Suspense>

        {/* Email Generator */}
        <EmailGenerator
          onCreditsChange={handleCreditsChange}
          onOpenPricing={() => setShowPricing(true)}
        />

        {/* Recent Emails */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              Recent Generations
            </h2>
            <a
              href="/dashboard/history"
              className="text-sm font-medium transition-colors duration-150"
              style={{ color: 'var(--accent-primary)' }}
              onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--accent-secondary)')}
              onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--accent-primary)')}
            >
              View All →
            </a>
          </div>
          <History key={historyRefreshKey} limit={3} />
        </div>
      </main>

      {/* Stripe Loading Overlay */}
      {stripeLoading && <StripeLoadingOverlay />}

      {/* Pricing Modal */}
      <PricingModal
        open={showPricing}
        onClose={() => setShowPricing(false)}
        onCheckout={handleCheckout}
        loading={stripeLoading}
      />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ background: 'var(--bg-primary)' }}
        >
          <div className="space-y-4 w-full max-w-2xl px-8">
            <div className="skeleton h-12 w-48 rounded-xl" />
            <div className="skeleton h-64 w-full rounded-2xl" />
            <div className="skeleton h-32 w-full rounded-2xl" />
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}
