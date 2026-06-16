export type SearchParams = Record<string, string | string[] | undefined>

/** Reads a single string value from a (possibly array) search param. */
export function getParam(sp: SearchParams, key: string): string | undefined {
  const value = sp[key]
  return Array.isArray(value) ? value[0] : value
}

/**
 * Builds an href for `pathname`, starting from the current params and applying
 * `updates`. An update value of undefined/null/'' removes that param.
 */
export function buildHref(
  pathname: string,
  current: SearchParams,
  updates: Record<string, string | number | undefined | null>,
): string {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(current)) {
    const single = Array.isArray(value) ? value[0] : value
    if (typeof single === 'string' && single !== '') params.set(key, single)
  }

  for (const [key, value] of Object.entries(updates)) {
    if (value === undefined || value === null || value === '') params.delete(key)
    else params.set(key, String(value))
  }

  const qs = params.toString()
  return qs ? `${pathname}?${qs}` : pathname
}
