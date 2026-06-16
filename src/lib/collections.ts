import { cache } from 'react'

import type { ProductCollection } from '@/payload-types'
import { getPayloadClient } from './payload'

/**
 * Featured, published product collections, ordered by their admin `sortOrder`.
 * `depth: 1` populates the `heroImage` relation.
 */
export const getFeaturedCollections = cache(async (limit = 6): Promise<ProductCollection[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'product-collections',
    where: {
      featured: { equals: true },
      _status: { equals: 'published' },
    },
    sort: 'sortOrder',
    depth: 1,
    limit,
    overrideAccess: false,
  })

  return docs
})

/** All published collections, ordered by `sortOrder` — for the collections index. */
export const getCollections = cache(async (): Promise<ProductCollection[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'product-collections',
    where: { _status: { equals: 'published' } },
    sort: 'sortOrder',
    depth: 1,
    limit: 100,
    overrideAccess: false,
  })

  return docs
})

/** A single published collection by slug, with `heroImage` populated. */
export const getCollectionBySlug = cache(
  async (slug: string): Promise<ProductCollection | null> => {
    const payload = await getPayloadClient()

    const { docs } = await payload.find({
      collection: 'product-collections',
      where: {
        slug: { equals: slug },
        _status: { equals: 'published' },
      },
      depth: 1,
      limit: 1,
      overrideAccess: false,
    })

    return docs[0] ?? null
  },
)
