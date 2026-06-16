import type { Media } from '@/payload-types'

export type ResolvedImage = {
  url: string
  alt: string
  width?: number
  height?: number
}

/**
 * Normalizes a Payload upload relation (which may be an unpopulated id string,
 * a populated Media doc, or null) into a usable image, or null when unavailable.
 */
export function resolveMedia(value: string | Media | null | undefined): ResolvedImage | null {
  if (!value || typeof value !== 'object' || !value.url) return null

  return {
    url: value.url,
    alt: value.alt ?? '',
    width: value.width ?? undefined,
    height: value.height ?? undefined,
  }
}
