import { FiPackage } from 'react-icons/fi'

import { parseProductSort } from '@/lib/product-options'
import { getProducts } from '@/lib/products'
import { getCategories } from '@/lib/categories'
import { getMaterials } from '@/lib/materials'
import { getParam, type SearchParams } from '@/lib/query-string'
import { ProductCard } from '@/components/products/product-card'
import { ProductFilters } from '@/components/products/product-filters'
import { SortSelect } from '@/components/products/sort-select'
import { MobileFilters } from '@/components/products/mobile-filters'
import { ProductsPagination } from '@/components/products/products-pagination'
import { ProductsSearch } from '@/components/products/products-search'
import { ScrollArea } from '@/components/ui/scroll-area'
import { generatedOgMetadata } from '@/lib/og'

export const metadata = {
  title: 'Shop — Fowz Furniture & Finishing',
  description: 'Browse handcrafted furniture and bespoke finishing from Fowz.',
  ...generatedOgMetadata({
    title: 'Shop — Fowz Furniture & Finishing',
    description: 'Browse handcrafted furniture and bespoke finishing from Fowz.',
    imageTitle: 'All furniture',
    eyebrow: 'Shop',
  }),
}

const PATHNAME = '/products'
// Listing pages run wider than content pages — use most of the viewport.
const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-8 xl:px-10'

export default async function ProductsPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<SearchParams>
}>) {
  const sp = await searchParams
  const room = getParam(sp, 'room')
  const category = getParam(sp, 'category')
  const material = getParam(sp, 'material')
  const search = getParam(sp, 'q') ?? ''
  const sort = parseProductSort(getParam(sp, 'sort'))
  const page = Number(getParam(sp, 'page') ?? '1') || 1

  const [result, categories, materials] = await Promise.all([
    getProducts({ room, category, material, search, sort, page }),
    getCategories(),
    getMaterials(),
  ])

  const { docs, totalDocs, totalPages, page: currentPage } = result

  const filters = (
    <ProductFilters
      categories={categories}
      materials={materials}
      pathname={PATHNAME}
      searchParams={sp}
    />
  )

  return (
    <div className="bg-background">
      <MobileFilters>{filters}</MobileFilters>

      {/* Page header */}
      <div className={`${GUTTER} pt-28 pb-4 sm:pb-6`}>
        <div className="flex items-center gap-3 text-secondary">
          <span className="h-px w-10 bg-secondary/50" />
          <span className="text-xs font-medium tracking-[0.28em] uppercase">Shop</span>
        </div>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            All furniture
          </h1>
          <p className="shrink-0 text-sm text-muted-foreground">
            {totalDocs} {totalDocs === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </div>

      <div className={`${GUTTER} pb-24 lg:pb-10`}>
        <div className="lg:grid lg:grid-cols-[230px_1fr] lg:gap-8">
          {/* Desktop sidebar — sticky so it stays in view while the grid scrolls */}
          <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <ScrollArea className="h-[calc(100dvh-7rem)] pr-3">{filters}</ScrollArea>
          </aside>

          {/* Main column */}
          <div className="min-w-0">
            {/* Toolbar */}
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
                  pathname={PATHNAME}
                  searchParams={sp}
                />
              </>
            ) : (
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20 text-center">
                <FiPackage className="size-8 text-muted-foreground" />
                <p className="mt-4 font-heading text-lg font-medium text-foreground">
                  No products found
                </p>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  Try adjusting or clearing your filters to see more of our range.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
