'use client'

import { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import Link from 'next/link'

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const { user, isLoaded } = useUser()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Map label → section ID
  const NAV_LINKS: { label: string; id: string }[] = [
    { label: 'Features',     id: 'features' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'Pricing',      id: 'pricing' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#4ECDC4]
                       flex items-center justify-center text-white font-bold text-sm
                       group-hover:scale-105 transition-transform"
          >
            M
          </div>
          <span className="font-semibold text-[#F5F5F7] text-base tracking-tight">
            Mail<span className="text-[#6C63FF]">Personify</span>
          </span>
        </Link>

        {/* ── Center Nav ── */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-[#A0A0B0] hover:text-[#F5F5F7] text-sm font-medium
                         transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ── Right Side ── */}
        <div className="flex items-center gap-3">
          {isLoaded && user ? (
            <>
              <div className="hidden sm:flex items-center gap-2">
                {user.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt={user.firstName || 'User'}
                    className="w-8 h-8 rounded-full border border-white/20 object-cover"
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#4ECDC4]
                               flex items-center justify-center text-white text-xs font-bold"
                  >
                    {(user.firstName || 'U')[0].toUpperCase()}
                  </div>
                )}
                <span className="text-[#A0A0B0] text-sm hidden md:block">
                  {user.firstName}
                </span>
              </div>
              <Link
                href="/dashboard"
                className="px-4 py-2 bg-[#6C63FF] hover:bg-[#5B52EE] text-white text-sm
                           font-medium rounded-lg transition-all duration-200
                           hover:shadow-lg hover:shadow-[#6C63FF]/25 hover:scale-[1.02]"
              >
                Go to Dashboard →
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="px-4 py-2 text-[#A0A0B0] hover:text-white text-sm
                           font-medium transition-all duration-200
                           border border-white/10 rounded-lg hover:border-white/20
                           hover:bg-white/5"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-4 py-2 bg-[#6C63FF] hover:bg-[#5B52EE] text-white text-sm
                           font-medium rounded-lg transition-all duration-200
                           hover:shadow-lg hover:shadow-[#6C63FF]/25 hover:scale-[1.02]"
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
