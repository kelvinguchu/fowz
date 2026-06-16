import { cache } from 'react'
import { getPayload } from 'payload'

import config from '@/payload.config'

/**
 * Returns a memoized Payload local-API client. `cache` dedupes the instance
 * within a single server request so we don't re-init Payload per query.
 */
export const getPayloadClient = cache(async () => getPayload({ config }))
