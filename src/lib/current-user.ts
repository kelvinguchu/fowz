import { cookies as getCookies } from 'next/headers'

import type { User } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'
import { authDebug, redactToken } from '@/lib/auth-debug'

/**
 * Resolves the signed-in user (or null) on the server.
 *
 * We read the JWT from the auth cookie and pass it to `payload.auth` via the
 * `Authorization` header rather than as a cookie. Payload's cookie-based auth
 * applies a CSRF/origin check and drops the token on full-page navigations
 * (which send no `Origin` header) — the `Authorization` path has no such check,
 * so it verifies reliably in server components.
 */
export async function getCurrentUser(): Promise<User | null> {
  const payload = await getPayloadClient()
  const cookieStore = await getCookies()
  const prefix = payload.config.cookiePrefix || 'payload'
  const cookieName = `${prefix}-token`
  const allCookies = cookieStore.getAll()
  const token = cookieStore.get(cookieName)?.value

  authDebug('server-current-user', 'cookie-store', {
    cookieName,
    cookieNames: allCookies.map((cookie) => cookie.name),
    token: redactToken(token),
  })

  if (!token) {
    authDebug('server-current-user', 'missing-token-cookie', { cookieName })
    return null
  }

  try {
    const { user } = await payload.auth({
      headers: new Headers({
        Authorization: `JWT ${token}`,
        DisableAutologin: 'true',
      }),
    })

    authDebug('server-current-user', 'payload-auth-result', {
      hasUser: Boolean(user),
      userId: user?.id,
      email: user?.email,
      verified: user?._verified,
    })

    return user ?? null
  } catch (error) {
    authDebug('server-current-user', 'payload-auth-error', {
      error: error instanceof Error ? error.message : String(error),
    })
    return null
  }
}
