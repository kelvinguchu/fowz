import { cache } from 'react'
import type { PaginatedDocs, Where } from 'payload'

import type { Product } from '@/payload-types'
import { getPayloadClient } from './payload'
import { type ProductSort } from './product-options'

/**
 * Featured, published products for the homepage and promo rails.
 * `depth: 1` populates the featuredImage relation used by product cards.
 */
export const getFeaturedProducts = cache(async (limit = 8): Promise<Product[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'products',
    where: {
      featured: { equals: true },
      _status: { equals: 'published' },
    },
    sort: '-updatedAt',
    depth: 1,
    limit,
    overrideAccess: false,
    select: PRODUCT_CARD_SELECT,
  })

  return docs as Product[]
})

/** A single published product by slug, with relations populated for the detail page. */
export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'products',
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
    },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  })

  return docs[0] ?? null
})

/** Other published products that share a category with the given product. */
export const getRelatedProducts = cache(
  async (product: Product, limit = 4): Promise<Product[]> => {
    const categoryIds = (product.categories ?? [])
      .map((c) => (typeof c === 'object' ? c.id : c))
      .filter(Boolean)

    if (categoryIds.length === 0) return []

    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'products',
      where: {
        _status: { equals: 'published' },
        id: { not_equals: product.id },
        categories: { in: categoryIds },
      },
      depth: 1,
      limit,
      overrideAccess: false,
      select: PRODUCT_CARD_SELECT,
    })

    return docs as Product[]
  },
)

const SORT_MAP: Record<ProductSort, string> = {
  newest: '-createdAt',
  'price-asc': 'price',
  'price-desc': '-price',
  name: 'title',
}

export const PRODUCTS_PER_PAGE = 12

const PRODUCT_CARD_SELECT = {
  title: true,
  slug: true,
  price: true,
  salePrice: true,
  featuredImage: true,
} as const

export type ProductQuery = {
  room?: string
  /** Category slug. */
  category?: string
  /** Material slug. */
  material?: string
  /** Product-collection slug. */
  collection?: string
  /** Free-text search across indexed product identity fields. */
  search?: string
  sort?: ProductSort
  page?: number
  limit?: number
}

/** Resolves a slug to its document id within a collection, or null. */
async function resolveSlugId(
  collection: 'categories' | 'materials' | 'product-collections',
  slug: string,
): Promise<string | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    overrideAccess: false,
  })
  return (docs[0]?.id as string | undefined) ?? null
}

/** Published products, filtered and paginated for the shop listing. */
export async function getProducts(query: ProductQuery = {}): Promise<PaginatedDocs<Product>> {
  const payload = await getPayloadClient()
  const limit = query.limit ?? PRODUCTS_PER_PAGE
  const page = query.page && query.page > 0 ? query.page : 1

  // Top-level conditions are AND-ed together; search is an OR group within them.
  const and: Where[] = [{ _status: { equals: 'published' } }]

  if (query.room) and.push({ roomTypes: { in: [query.room] } })

  const [categoryId, materialId, collectionId] = await Promise.all([
    query.category ? resolveSlugId('categories', query.category) : Promise.resolve(null),
    query.material ? resolveSlugId('materials', query.material) : Promise.resolve(null),
    query.collection ? resolveSlugId('product-collections', query.collection) : Promise.resolve(null),
  ])

  if (query.category) {
    const id = categoryId
    and.push({ categories: { in: [id ?? '__no_match__'] } })
  }

  if (query.material) {
    const id = materialId
    and.push({ materials: { in: [id ?? '__no_match__'] } })
  }

  if (query.collection) {
    const id = collectionId
    and.push({ collections: { in: [id ?? '__no_match__'] } })
  }

  const term = query.search?.trim()
  if (term) {
    // Keep live listing search on indexed short fields. Broad text search belongs in a search index.
    and.push({
      or: [
        { title: { like: term } },
        { sku: { like: term } },
        { slug: { like: term } },
      ],
    })
  }

  const result = await payload.find({
    collection: 'products',
    where: { and },
    sort: SORT_MAP[query.sort ?? 'newest'],
    depth: 1,
    page,
    limit,
    overrideAccess: false,
    select: PRODUCT_CARD_SELECT,
  })

  return result as PaginatedDocs<Product>
}
