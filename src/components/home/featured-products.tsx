import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { getFeaturedProducts } from '@/lib/products'
import { ProductCard } from '@/components/products/product-card'

export async function FeaturedProducts() {
  const products = await getFeaturedProducts(8)

  if (products.length === 0) return null

  return (
    <section className="bg-background py-8 md:py-10">
      <div className="w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28">
        {/* Heading */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 max-w-xl">
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Handpicked</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Featured pieces
            </h2>
          </div>

          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:px-5"
          >
            <span className="sm:hidden">View all</span>
            <span className="hidden sm:inline">Shop all products</span>
            <FiArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Product grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              imageSizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
