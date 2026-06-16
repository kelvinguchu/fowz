import { cache } from 'react'

import type { Category } from '@/payload-types'
import { getPayloadClient } from './payload'

/** Published categories, ordered by admin `sortOrder` — used for filters and nav. */
export const getCategories = cache(async (): Promise<Category[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'categories',
    where: { _status: { equals: 'published' } },
    sort: 'sortOrder',
    depth: 0,
    limit: 100,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
    },
  })

  return docs as Category[]
})
