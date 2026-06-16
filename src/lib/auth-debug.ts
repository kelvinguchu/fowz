const AUTH_DEBUG =
  process.env.NEXT_PUBLIC_AUTH_DEBUG === '1' ||
  process.env.AUTH_DEBUG === '1'

type LogData = Record<string, unknown>

export function authDebug(scope: string, event: string, data: LogData = {}) {
  if (!AUTH_DEBUG) return

  const timestamp = new Date().toISOString()
  // Keep this one-line and structured so the terminal is searchable.
  console.log(`[auth:${scope}] ${event}`, { at: timestamp, ...data })
}

export function redactToken(value: string | null | undefined) {
  if (!value) return null

  return {
    length: value.length,
    start: value.slice(0, 8),
    end: value.slice(-8),
  }
}

export function summarizeCookieHeader(cookieHeader: string | null | undefined) {
  if (!cookieHeader) {
    return {
      hasCookieHeader: false,
      names: [],
    }
  }

  const names = cookieHeader
    .split(';')
    .map((part) => part.trim().split('=')[0])
    .filter(Boolean)

  return {
    hasCookieHeader: true,
    names,
  }
}
