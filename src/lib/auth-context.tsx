'use client'

import * as React from 'react'

import { authDebug } from '@/lib/auth-debug'

export type AuthUser = {
  id: string
  email: string
  name?: string | null
  phone?: string | null
  roles?: string[]
  _verified?: boolean | null
}

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  refresh: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [user, setUser] = React.useState<AuthUser | null>(null)
  const [loading, setLoading] = React.useState(true)

  const refresh = React.useCallback(async () => {
    const path =
      typeof globalThis.window === 'object'
        ? globalThis.window.location.pathname + globalThis.window.location.search
        : null

    authDebug('client-auth', 'refresh-start', {
      path,
    })

    try {
      const res = await fetch('/api/users/me', {
        credentials: 'include',
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-store',
        },
      })
      authDebug('client-auth', 'refresh-response', {
        status: res.status,
        ok: res.ok,
      })
      if (!res.ok) {
        setUser(null)
        return
      }
      const data = await res.json()
      authDebug('client-auth', 'refresh-body', {
        hasUser: Boolean(data?.user),
        userId: data?.user?.id,
        email: data?.user?.email,
        verified: data?.user?._verified,
      })
      setUser((data?.user as AuthUser) ?? null)
    } catch (error) {
      authDebug('client-auth', 'refresh-error', {
        error: error instanceof Error ? error.message : String(error),
      })
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    void refresh()
  }, [refresh])

  const logout = React.useCallback(async () => {
    authDebug('client-auth', 'logout-start')
    try {
      const res = await fetch('/api/users/logout', { method: 'POST', credentials: 'include' })
      authDebug('client-auth', 'logout-response', { status: res.status, ok: res.ok })
    } catch (error) {
      authDebug('client-auth', 'logout-error', {
        error: error instanceof Error ? error.message : String(error),
      })
      // ignore network errors on logout
    }
    setUser(null)
  }, [])

  const value = React.useMemo(
    () => ({ user, loading, refresh, logout }),
    [user, loading, refresh, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

/** Two-letter initials from a user's name (or email as fallback). */
export function getInitials(user: AuthUser | null): string {
  const source = user?.name?.trim() || user?.email || ''
  if (!source) return '?'
  const parts = source.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return source.slice(0, 2).toUpperCase()
}

/** Pulls a human message out of a Payload error response body. */
export function getApiError(data: unknown): string {
  if (data && typeof data === 'object') {
    const body = data as { errors?: { message?: string }[]; message?: string }
    return body.errors?.[0]?.message || body.message || ''
  }
  return ''
}
