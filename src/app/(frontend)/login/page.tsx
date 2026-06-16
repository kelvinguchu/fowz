'use client'

import * as React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

import { AuthCard, AuthError, AuthField } from '@/components/auth/auth-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuth, getApiError } from '@/lib/auth-context'
import { authDebug } from '@/lib/auth-debug'

function getSafeRedirect(value: string | null) {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return '/account'

  return value
}

export default function LoginPage() {
  const params = useSearchParams()
  const { refresh } = useAuth()
  const formRef = React.useRef<HTMLFormElement>(null)
  const [error, setError] = React.useState('')
  const [pending, setPending] = React.useState(false)

  async function handleSubmit() {
    setError('')
    const form = formRef.current
    if (!form) return
    const fd = new FormData(form)
    const field = (key: string) => {
      const value = fd.get(key)
      return typeof value === 'string' ? value : ''
    }
    setPending(true)
    const redirectTarget = getSafeRedirect(params.get('redirect'))

    authDebug('login-page', 'submit-start', {
      redirectTarget,
      hasEmail: Boolean(field('email')),
    })

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: field('email'), password: field('password') }),
      })
      authDebug('login-page', 'login-response', {
        status: res.status,
        ok: res.ok,
        redirected: res.redirected,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        authDebug('login-page', 'login-error-body', {
          message: getApiError(data),
        })
        setError(getApiError(data) || 'Invalid email or password.')
        setPending(false)
        return
      }
      authDebug('login-page', 'login-success-body', {
        hasToken: Boolean(data?.token),
        hasUser: Boolean(data?.user),
        userId: data?.user?.id,
        email: data?.user?.email,
        verified: data?.user?._verified,
      })

      if (data?.user?._verified !== true) {
        authDebug('login-page', 'blocked-unverified-user', {
          userId: data?.user?.id,
          email: data?.user?.email,
          verified: data?.user?._verified,
        })
        await fetch('/api/users/logout', { method: 'POST', credentials: 'include' }).catch(() => null)
        setError('Please verify your email before signing in. Check your inbox for the verification link.')
        setPending(false)
        return
      }

      await refresh()
      authDebug('login-page', 'navigate', { redirectTarget })
      // Full navigation so the freshly-set auth cookie is carried into the
      // dynamic server render of the destination (a soft router nav doesn't).
      globalThis.location.assign(redirectTarget)
    } catch (error) {
      authDebug('login-page', 'submit-error', {
        error: error instanceof Error ? error.message : String(error),
      })
      setError('Something went wrong. Please try again.')
      setPending(false)
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to manage your account and quote requests."
      footer={
        <>
          New here?{' '}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form
        ref={formRef}
        onSubmit={async (event) => {
          event.preventDefault()
          await handleSubmit()
        }}
        className="space-y-4"
      >
        <AuthError>{error}</AuthError>
        <AuthField label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-11" />
        </AuthField>
        <AuthField label="Password" htmlFor="password">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="h-11"
          />
        </AuthField>
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-sm text-secondary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="lg" disabled={pending} className="h-11 w-full rounded-xl">
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </AuthCard>
  )
}
