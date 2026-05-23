'use client'

import { useEffect, useState, useCallback } from 'react'
import { Zap } from 'lucide-react'

interface CreditsBadgeProps {
  onOpenPricing?: () => void
  refreshKey?: number
}

export default function CreditsBadge({ onOpenPricing, refreshKey }: CreditsBadgeProps) {
  const [credits, setCredits] = useState<number | null>(null)

  const fetchCredits = useCallback(async () => {
    try {
      const res = await fetch('/api/credits')
      const data = await res.json()
      setCredits(data.credits)
    } catch {
      console.error('Failed to fetch credits')
    }
  }, [])

  useEffect(() => {
    fetchCredits()
  }, [fetchCredits, refreshKey])

  /* Skeleton while loading */
  if (credits === null) {
    return (
      <div
        className="h-8 w-28 rounded-full skeleton"
        aria-label="Loading credits..."
      />
    )
  }

  /* Determine color tier */
  const isLow = credits < 5
  const isMid = credits >= 5 && credits <= 20
  const isHigh = credits > 20

  const color = isHigh
    ? 'var(--success)'
    : isMid
    ? 'var(--warning)'
    : 'var(--danger)'

  const bg = isHigh
    ? 'rgba(34,197,94,0.1)'
    : isMid
    ? 'rgba(245,158,11,0.1)'
    : 'rgba(239,68,68,0.1)'

  const border = isHigh
    ? 'rgba(34,197,94,0.25)'
    : isMid
    ? 'rgba(245,158,11,0.25)'
    : 'rgba(239,68,68,0.3)'

  return (
    <button
      id="credits-badge"
      onClick={onOpenPricing}
      aria-label={`${credits} credits remaining. Click to buy more.`}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 ${
        isLow ? 'animate-pulseGlow' : ''
      }`}
      style={{
        background: bg,
        color: color,
        border: `1px solid ${border}`,
        cursor: onOpenPricing ? 'pointer' : 'default',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.opacity = '0.85'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.opacity = '1'
      }}
    >
      <Zap
        size={13}
        fill={isLow ? color : 'none'}
        style={{ color }}
      />
      <span>{credits}</span>
      <span style={{ opacity: 0.75, fontWeight: 500 }}>
        Credit{credits !== 1 ? 's' : ''}
      </span>
    </button>
  )
}
