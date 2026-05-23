'use client'

import { useSignIn, useClerk } from '@clerk/nextjs'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import AuthLeftPanel from '@/components/AuthLeftPanel'

export default function SignInPage() {
  const { signIn } = useSignIn()
  const clerk = useClerk()
  const isLoaded = clerk.loaded
  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  // Queue a pending Google redirect if user clicks before Clerk loads
  const pendingGoogleRef = useRef(false)

  useEffect(() => {
    if (isLoaded && pendingGoogleRef.current) {
      pendingGoogleRef.current = false
      triggerGoogleOAuth()
    }
  }, [isLoaded])

  const triggerGoogleOAuth = async () => {
    if (!signIn) return
    setGoogleLoading(true)
    setError('')
    try {
      const { error: ssoError } = await signIn.sso({
        strategy: 'oauth_google',
        redirectUrl: `${window.location.origin}/sso-callback`,
        redirectCallbackUrl: `${window.location.origin}/sso-callback`,
      })
      if (ssoError) {
        setError(ssoError.message || 'Google sign in failed.')
        setGoogleLoading(false)
      }
    } catch (err: any) {
      console.error('Google OAuth error full object:', err)
      setGoogleLoading(false)
      if (err?.message) {
        setError(err.message)
      } else {
        setError('Google sign in failed. Check browser console for details.')
      }
    }
  }

  const handleGoogleSignIn = () => {
    if (!isLoaded) {
      pendingGoogleRef.current = true
      setGoogleLoading(true)
      return
    }
    triggerGoogleOAuth()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded || !signIn) return
    setLoading(true)
    setError('')

    try {
      const { error: createError } = await signIn.create({
        identifier: emailAddress,
        password,
      })

      if (createError) {
        setError(createError.message || 'Invalid email or password')
        setLoading(false)
        return
      }

      if (signIn.status === 'complete') {
        const { error: finalizeError } = await signIn.finalize()
        if (finalizeError) {
          setError(finalizeError.message || 'Failed to finalize session')
        } else {
          router.push('/dashboard')
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--bg-primary)', fontFamily: "'Poppins', sans-serif" }}
    >
      <AuthLeftPanel mode="sign-in" />

      <div
        className="flex-1 flex items-center justify-center px-6 py-12"
        style={{ background: 'var(--bg-secondary)' }}
      >
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden justify-center">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-base"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: '#050505',
              }}
            >
              M
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Mail<span style={{ color: 'var(--accent-primary)' }}>Personify</span>
            </span>
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Welcome back
            </h1>
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Sign in to your account
            </p>
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 bg-[var(--bg-tertiary)] hover:bg-[#222230] border border-white/10 hover:border-white/20 rounded-xl py-3 px-4 text-sm font-medium transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ color: 'var(--text-primary)' }}
          >
            {googleLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Connecting to Google...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              or continue with email
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={emailAddress}
                onChange={e => setEmailAddress(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-[var(--bg-tertiary)] border border-white/10 rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:border-white/20 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/20"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[var(--bg-tertiary)] border border-white/10 rounded-xl pl-4 pr-11 py-3 text-sm transition-all duration-200 hover:border-white/20 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/20"
                  style={{ color: 'var(--text-primary)' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center p-1 text-[#5A5A70] hover:text-[#A0A0B0] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="p-3 rounded-xl border flex items-start gap-2"
                style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)' }}
              >
                <span className="text-sm leading-none mt-0.5">⚠️</span>
                <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !isLoaded}
              className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-all duration-200 hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-black" />
                  Signing in...
                </>
              ) : (
                'Sign In →'
              )}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/sign-up" className="font-semibold hover:underline" style={{ color: 'var(--accent-primary)' }}>
              Start free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
