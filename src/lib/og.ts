export const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
export const SITE_NAME = 'Fowz Furniture & Finishing'

/**
 * Builds the URL for a dynamically-generated OpenGraph image (rendered by the
 * `/og` route via `next/og`). Relative — `metadataBase` makes it absolute.
 */
export function ogImageUrl(title: string, eyebrow = 'Furniture & Finishing'): string {
  const params = new URLSearchParams({ title })
  if (eyebrow) params.set('eyebrow', eyebrow)
  return `/og?${params.toString()}`
}

export function generatedOgMetadata({
  title,
  description,
  imageTitle = title,
  eyebrow,
}: {
  title: string
  description?: string
  imageTitle?: string
  eyebrow?: string
}) {
  const image = {
    url: ogImageUrl(imageTitle, eyebrow),
    width: 1200,
    height: 630,
    alt: title,
  }

  return {
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  } as const
}
