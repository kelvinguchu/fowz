'use client'

import * as React from 'react'

import { AuthError, AuthField } from '@/components/auth/auth-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { getApiError } from '@/lib/auth-context'

export function ChangePasswordForm() {
  const formRef = React.useRef<HTMLFormElement>(null)
  const [error, setError] = React.useState('')
  const [success, setSuccess] = React.useState('')
  const [pending, setPending] = React.useState(false)

  async function handleSubmit() {
    setError('')
    setSuccess('')
    const form = formRef.current
    if (!form) return
    const fd = new FormData(form)
    const field = (key: string) => {
      const value = fd.get(key)
      return typeof value === 'string' ? value : ''
    }
    const currentPassword = field('currentPassword')
    const newPassword = field('newPassword')
    const confirm = field('confirm')

    if (newPassword !== confirm) {
      setError('New passwords do not match.')
      return
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }

    setPending(true)
    try {
      const res = await fetch('/api/users/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(getApiError(data) || 'Could not change your password.')
        setPending(false)
        return
      }
      setSuccess('Password changed.')
      formRef.current?.reset()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={async (event) => {
        event.preventDefault()
        await handleSubmit()
      }}
      className="space-y-4"
    >
      <AuthError>{error}</AuthError>
      {success && (
        <p className="rounded-xl bg-secondary/10 px-4 py-3 text-sm text-secondary">{success}</p>
      )}
      <AuthField label="Current password" htmlFor="currentPassword">
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          className="h-11"
        />
      </AuthField>
      <div className="grid gap-4 sm:grid-cols-2">
        <AuthField label="New password" htmlFor="newPassword">
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className="h-11"
          />
        </AuthField>
        <AuthField label="Confirm new password" htmlFor="confirm">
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
      </div>
      <Button type="submit" disabled={pending} className="h-10 rounded-xl">
        {pending ? 'Saving…' : 'Change password'}
      </Button>
    </form>
  )
}
