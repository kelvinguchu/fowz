const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-8 xl:px-10'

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

export default function CollectionLoading() {
  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-6`}>
        <div className="h-4 w-44 rounded-full bg-muted" />
        <div className="mt-4 flex items-end justify-between gap-4">
          <div className="h-10 w-64 rounded-lg bg-muted sm:h-12" />
          <div className="h-4 w-20 rounded-full bg-muted" />
        </div>
        <div className="mt-4 h-16 max-w-2xl rounded-lg bg-muted" />
      </div>

      <div className={`${GUTTER} pt-5 pb-8 sm:pt-8 sm:pb-10`}>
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
  )
}
