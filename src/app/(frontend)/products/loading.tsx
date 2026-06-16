const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-8 xl:px-10'

const FILTER_SKELETON_KEYS = [
  'filter-skeleton-1',
  'filter-skeleton-2',
  'filter-skeleton-3',
  'filter-skeleton-4',
  'filter-skeleton-5',
  'filter-skeleton-6',
  'filter-skeleton-7',
  'filter-skeleton-8',
  'filter-skeleton-9',
  'filter-skeleton-10',
] as const

const PRODUCT_SKELETON_KEYS = [
  'product-skeleton-1',
  'product-skeleton-2',
  'product-skeleton-3',
  'product-skeleton-4',
  'product-skeleton-5',
  'product-skeleton-6',
  'product-skeleton-7',
  'product-skeleton-8',
  'product-skeleton-9',
  'product-skeleton-10',
] as const

export default function ProductsLoading() {
  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-4 sm:pb-6`}>
        <div className="h-3 w-24 rounded-full bg-muted" />
        <div className="mt-4 flex items-end justify-between gap-4">
          <div className="h-10 w-56 rounded-lg bg-muted sm:h-12" />
          <div className="h-4 w-20 rounded-full bg-muted" />
        </div>
      </div>

      <div className={`${GUTTER} pb-24 lg:pb-10`}>
        <div className="lg:grid lg:grid-cols-[230px_1fr] lg:gap-8">
          <aside className="hidden space-y-5 lg:block">
            <div className="h-7 w-24 rounded bg-muted" />
            <div className="space-y-2">
              {FILTER_SKELETON_KEYS.map((key) => (
                <div key={key} className="h-9 rounded-lg bg-muted" />
              ))}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <div className="h-10 flex-1 rounded-md bg-muted sm:w-64 sm:flex-none" />
              <div className="h-10 w-44 rounded-md bg-muted sm:w-52" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {PRODUCT_SKELETON_KEYS.map((key) => (
                <div key={key} className="aspect-4/5 rounded-3xl bg-muted" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
