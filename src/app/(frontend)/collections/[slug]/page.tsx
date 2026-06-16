import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { FiChevronRight, FiPackage } from 'react-icons/fi'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { getCollectionBySlug } from '@/lib/collections'
import { getProducts } from '@/lib/products'
import { parseProductSort } from '@/lib/product-options'
import { getParam, type SearchParams } from '@/lib/query-string'
import { resolveMedia } from '@/lib/media'
import { generatedOgMetadata } from '@/lib/og'
import { cn } from '@/lib/utils'
import { ProductCard } from '@/components/products/product-card'
import { SortSelect } from '@/components/products/sort-select'
import { ProductsSearch } from '@/components/products/products-search'
import { ProductsPagination } from '@/components/products/products-pagination'

const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-8 xl:px-10'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)
  if (!collection) return { title: 'Collection not found — Fowz Furniture' }

  const title = `${collection.title} — Fowz Furniture & Finishing`

  return {
    title,
    ...generatedOgMetadata({
      title,
      imageTitle: collection.title,
      eyebrow: 'Collection',
    }),
  }
}

export default async function CollectionPage({
  params,
  searchParams,
}: Readonly<{
  params: Promise<{ slug: string }>
  searchParams: Promise<SearchParams>
}>) {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)

  if (!collection) notFound()

  const sp = await searchParams
  const search = getParam(sp, 'q') ?? ''
  const sort = parseProductSort(getParam(sp, 'sort'))
  const page = Number(getParam(sp, 'page') ?? '1') || 1

  const result = await getProducts({ collection: slug, search, sort, page })
  const { docs, totalDocs, totalPages, page: currentPage } = result

  const image = resolveMedia(collection.heroImage)
  const pathname = `/collections/${slug}`

  const breadcrumb = (light: boolean) => (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-sm',
        light ? 'text-white/80' : 'text-muted-foreground',
      )}
    >
      <Link href="/" className="transition-colors hover:opacity-100 hover:underline">
        Home
      </Link>
      <FiChevronRight className="size-3.5" />
      <Link href="/collections" className="transition-colors hover:underline">
        Collections
      </Link>
    </nav>
  )

  return (
    <div className="bg-background">
      {/* Hero */}
      {image ? (
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image src={image.url} alt={image.alt || collection.title} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/45 to-black/40" />
          </div>
          <div className={`${GUTTER} pt-28 pb-6 sm:pt-32 sm:pb-10`}>
            {breadcrumb(true)}
            <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <h1 className="max-w-3xl font-heading text-3xl font-medium tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
                {collection.title}
              </h1>
              <p className="shrink-0 text-sm text-white/70">
                {totalDocs} {totalDocs === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
            {collection.description && (
              <div className="mt-4 max-w-2xl leading-relaxed text-white/85 [&_p]:mb-2">
                <RichText data={collection.description} />
              </div>
            )}
          </div>
        </section>
      ) : (
        <div className={`${GUTTER} pt-28 pb-6`}>
          {breadcrumb(false)}
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {collection.title}
            </h1>
            <p className="shrink-0 text-sm text-muted-foreground">
              {totalDocs} {totalDocs === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          {collection.description && (
            <div className="mt-4 max-w-2xl leading-relaxed text-muted-foreground [&_p]:mb-2">
              <RichText data={collection.description} />
            </div>
          )}
        </div>
      )}

      {/* Products */}
      <div className={`${GUTTER} pt-5 pb-8 sm:pt-8 sm:pb-10`}>
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <ProductsSearch initialValue={search} className="flex-1 sm:w-64 sm:flex-none" />
          <SortSelect value={sort} />
        </div>

        {docs.length > 0 ? (
          <>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 sm:mt-6">
              {docs.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  imageSizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw"
                />
              ))}
            </div>
            <ProductsPagination
              page={currentPage ?? 1}
              totalPages={totalPages ?? 1}
              pathname={pathname}
              searchParams={sp}
            />
          </>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20 text-center">
            <FiPackage className="size-8 text-muted-foreground" />
            <p className="mt-4 font-heading text-lg font-medium text-foreground">
              No products in this collection yet
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Check back soon — we&apos;re adding pieces to this collection.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
