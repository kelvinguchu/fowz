import { cache } from 'react'

import type { Material } from '@/payload-types'
import { getPayloadClient } from './payload'

/** Published materials / finishes, ordered by title — used for filters. */
export const getMaterials = cache(async (): Promise<Material[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'materials',
    where: { _status: { equals: 'published' } },
    sort: 'title',
    depth: 0,
    limit: 100,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
    },
  })

  return docs as Material[]
})
