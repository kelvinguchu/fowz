import { cookies as getCookies, headers as getHeaders } from 'next/headers'

import { authDebug, redactToken, summarizeCookieHeader } from '@/lib/auth-debug'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export async function GET() {
  const payload = await getPayloadClient()
  const headers = await getHeaders()
  const cookieStore = await getCookies()
  const cookieName = `${payload.config.cookiePrefix || 'payload'}-token`
  const token = cookieStore.get(cookieName)?.value

  let authWithCookieUser = null
  let authWithJwtUser = null
  let authWithCookieError = null
  let authWithJwtError = null

  try {
    const result = await payload.auth({
      headers: new Headers({
        cookie: token ? `${cookieName}=${token}` : '',
        DisableAutologin: 'true',
        ...(headers.get('sec-fetch-site')
          ? { 'sec-fetch-site': headers.get('sec-fetch-site') as string }
          : {}),
      }),
    })
    authWithCookieUser = result.user
      ? {
          id: result.user.id,
          email: result.user.email,
          verified: result.user._verified,
        }
      : null
  } catch (error) {
    authWithCookieError = error instanceof Error ? error.message : String(error)
  }

  try {
    const result = await payload.auth({
      headers: new Headers({
        Authorization: token ? `JWT ${token}` : '',
        DisableAutologin: 'true',
      }),
    })
    authWithJwtUser = result.user
      ? {
          id: result.user.id,
          email: result.user.email,
          verified: result.user._verified,
        }
      : null
  } catch (error) {
    authWithJwtError = error instanceof Error ? error.message : String(error)
  }

  const body = {
    cookieName,
    cookieHeader: summarizeCookieHeader(headers.get('cookie')),
    cookieStoreNames: cookieStore.getAll().map((cookie) => cookie.name),
    token: redactToken(token),
    request: {
      origin: headers.get('origin'),
      referer: headers.get('referer'),
      secFetchSite: headers.get('sec-fetch-site'),
      secFetchMode: headers.get('sec-fetch-mode'),
      rsc: headers.get('rsc'),
    },
    authWithCookie: {
      user: authWithCookieUser,
      error: authWithCookieError,
    },
    authWithJwt: {
      user: authWithJwtUser,
      error: authWithJwtError,
    },
  }

  authDebug('auth-debug-route', 'probe', body)

  return Response.json(body, {
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}
