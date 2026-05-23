'use client'

import { Check, Zap, Loader2 } from 'lucide-react'

interface PricingCardProps {
  name: string
  price: number
  credits: number
  features: string[]
  priceId: string
  highlighted?: boolean
  onSelect: (priceId: string) => void
  loading: boolean
}

export default function PricingCard({
  name,
  price,
  credits,
  features,
  priceId,
  highlighted = false,
  onSelect,
  loading,
}: PricingCardProps) {
  return (
    <div
      className="relative rounded-2xl p-5 transition-all duration-200"
      style={
        highlighted
          ? {
              background: 'linear-gradient(145deg, rgba(108,99,255,0.15), rgba(78,205,196,0.08))',
              border: '1px solid var(--border-accent)',
              boxShadow: '0 0 40px rgba(108,99,255,0.2)',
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
        if (!highlighted) el.style.boxShadow = '0 8px 32px rgba(108,99,255,0.12)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform = 'scale(1)'
        if (!highlighted) el.style.boxShadow = 'none'
      }}
    >
      {/* Popular badge */}
      {highlighted && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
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

      <div className="space-y-4">
        {/* Pricing */}
        <div>
          <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
            {name}
          </h3>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              ${price}
            </span>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
              one-time
            </span>
          </div>
          <p className="text-sm font-medium mt-0.5 flex items-center gap-1" style={{ color: 'var(--accent-secondary)' }}>
            <Zap size={12} />
            {credits} credits included
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-2">
          {features.map(feature => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Check
                size={14}
                className="mt-0.5 flex-shrink-0"
                style={{ color: 'var(--success)' }}
              />
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          id={`pricing-card-${name.toLowerCase()}`}
          onClick={() => onSelect(priceId)}
          disabled={loading}
          className="w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          style={
            highlighted
              ? {
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  boxShadow: '0 0 20px var(--accent-glow)',
                }
              : {
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }
          }
          onMouseEnter={e => {
            if (!loading) {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)'
              if (highlighted) (e.currentTarget as HTMLElement).style.boxShadow = '0 0 32px var(--accent-glow)'
            }
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            if (highlighted) (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--accent-glow)'
          }}
        >
          {loading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Redirecting...
            </>
          ) : (
            `Get ${credits} Credits`
          )}
        </button>
      </div>
    </div>
  )
}
