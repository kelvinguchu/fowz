'use client'

import * as React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { FiCheckCircle, FiXCircle } from 'react-icons/fi'

import { AuthCard } from '@/components/auth/auth-card'
import { Button } from '@/components/ui/button'

type Status = 'verifying' | 'success' | 'error'

export default function VerifyEmailPage() {
  const params = useSearchParams()
  const token = params.get('token') ?? ''
  const [status, setStatus] = React.useState<Status>('verifying')

  React.useEffect(() => {
    if (!token) {
      setStatus('error')
      return
    }
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/users/verify/${token}`, { method: 'POST' })
        if (!cancelled) setStatus(res.ok ? 'success' : 'error')
      } catch {
        if (!cancelled) setStatus('error')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [token])

  if (status === 'verifying') {
    return (
      <AuthCard title="Verifying your email" subtitle="Hold on a moment while we confirm your account.">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
      </AuthCard>
    )
  }

  if (status === 'success') {
    return (
      <AuthCard title="Email verified" subtitle="Your account is now active. You can sign in.">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <FiCheckCircle className="size-12 text-secondary" />
          <Button render={<Link href="/login" />} nativeButton={false} size="lg" className="h-11 w-full rounded-xl">
            Sign in
          </Button>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Verification failed"
      subtitle="This verification link is invalid or has expired."
      footer={
        <Link href="/register" className="font-medium text-primary hover:underline">
          Create a new account
        </Link>
      }
    >
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <FiXCircle className="size-12 text-destructive" />
        <p className="text-sm text-muted-foreground">
          Try signing in — if your account isn&apos;t verified yet, register again to get a fresh
          link.
        </p>
      </div>
    </AuthCard>
  )
}
