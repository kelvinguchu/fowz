'use client'

import * as React from 'react'
import Link from 'next/link'

import { AuthCard, AuthError, AuthField } from '@/components/auth/auth-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { getApiError } from '@/lib/auth-context'

export default function RegisterPage() {
  const [error, setError] = React.useState('')
  const [pending, setPending] = React.useState(false)
  const [done, setDone] = React.useState(false)

  async function submitRegistration(form: HTMLFormElement) {
    setError('')
    const fd = new FormData(form)
    const field = (key: string) => {
      const value = fd.get(key)

      return typeof value === 'string' ? value : ''
    }
    setPending(true)
    try {
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: field('name'),
          phone: field('phone'),
          email: field('email'),
          password: field('password'),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(getApiError(data) || 'Could not create your account.')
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
    void submitRegistration(e.currentTarget)
  }

  if (done) {
    return (
      <AuthCard
        title="Check your email"
        subtitle="We've sent you a verification link. Confirm your email to activate your account, then sign in."
        footer={
          <Link href="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        }
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          Didn&apos;t get it? Check your spam folder, or try registering again in a few minutes.
        </p>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Save your details and track your quote requests."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <AuthError>{error}</AuthError>
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField label="Full name" htmlFor="name">
            <Input id="name" name="name" autoComplete="name" className="h-11" />
          </AuthField>
          <AuthField label="Phone" htmlFor="phone">
            <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-11" />
          </AuthField>
        </div>
        <AuthField label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-11" />
        </AuthField>
        <AuthField label="Password" htmlFor="password" hint="At least 8 characters.">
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
        <Button type="submit" size="lg" disabled={pending} className="h-11 w-full rounded-xl">
          {pending ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthCard>
  )
}
