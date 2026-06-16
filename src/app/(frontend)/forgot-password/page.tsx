'use client'

import * as React from 'react'
import Link from 'next/link'

import { AuthCard, AuthError, AuthField } from '@/components/auth/auth-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { getApiError } from '@/lib/auth-context'

export default function ForgotPasswordPage() {
  const [error, setError] = React.useState('')
  const [pending, setPending] = React.useState(false)
  const [done, setDone] = React.useState(false)

  async function submitForgotPassword(form: HTMLFormElement) {
    setError('')
    const fd = new FormData(form)
    const emailValue = fd.get('email')
    const email = typeof emailValue === 'string' ? emailValue : ''
    setPending(true)
    try {
      const res = await fetch('/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(getApiError(data) || 'Could not send the reset link.')
        setPending(false)
        return
      }
      setDone(true)
    } catch {
      setError('Something went wrong. Please try again.')
      setPending(false)
    }
  }

  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    void submitForgotPassword(e.currentTarget)
  }

  if (done) {
    return (
      <AuthCard
        title="Check your email"
        subtitle="If an account exists for that address, we've sent a link to reset your password."
        footer={
          <Link href="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        }
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          The link expires in 1 hour. Check your spam folder if you don&apos;t see it.
        </p>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <AuthError>{error}</AuthError>
        <AuthField label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-11" />
        </AuthField>
        <Button type="submit" size="lg" disabled={pending} className="h-11 w-full rounded-xl">
          {pending ? 'Sending…' : 'Send reset link'}
        </Button>
      </form>
    </AuthCard>
  )
}
