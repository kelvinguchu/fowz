'use client'

import * as React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

import { AuthCard, AuthError, AuthField } from '@/components/auth/auth-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuth, getApiError } from '@/lib/auth-context'

export default function ResetPasswordPage() {
  const params = useSearchParams()
  const { refresh } = useAuth()
  const formRef = React.useRef<HTMLFormElement>(null)
  const token = params.get('token') ?? ''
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
    const password = field('password')
    const confirm = field('confirm')
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setPending(true)
    try {
      const res = await fetch('/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(getApiError(data) || 'This reset link is invalid or has expired.')
        setPending(false)
        return
      }
      await refresh()
      globalThis.location.assign('/account')
    } catch {
      setError('Something went wrong. Please try again.')
      setPending(false)
    }
  }

  if (!token) {
    return (
      <AuthCard
        title="Invalid reset link"
        subtitle="This link is missing or malformed."
        footer={
          <Link href="/forgot-password" className="font-medium text-primary hover:underline">
            Request a new link
          </Link>
        }
      >
        <p className="text-sm text-muted-foreground">Please request a new password reset link.</p>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Set a new password" subtitle="Choose a new password for your account.">
      <form
        ref={formRef}
        onSubmit={async (event) => {
          event.preventDefault()
          await handleSubmit()
        }}
        className="space-y-4"
      >
        <AuthError>{error}</AuthError>
        <AuthField label="New password" htmlFor="password" hint="At least 8 characters.">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className="h-11"
          />
        </AuthField>
        <AuthField label="Confirm password" htmlFor="confirm">
          <Input
            id="confirm"
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className="h-11"
          />
        </AuthField>
        <Button type="submit" size="lg" disabled={pending} className="h-11 w-full rounded-xl">
          {pending ? 'Saving…' : 'Reset password'}
        </Button>
      </form>
    </AuthCard>
  )
}
