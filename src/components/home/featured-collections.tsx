import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { getFeaturedCollections } from '@/lib/collections'
import { CollectionCard } from '@/components/collections/collection-card'

export async function FeaturedCollections() {
  const collections = await getFeaturedCollections(6)

  if (collections.length === 0) return null

  return (
    <section className="bg-muted py-8 md:py-10">
      <div className="w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28">
        {/* Heading */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 max-w-xl">
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Curated</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Our collections
            </h2>
          </div>

          <Link
            href="/collections"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:px-5"
          >
            <span className="sm:hidden">View all</span>
            <span className="hidden sm:inline">Browse all collections</span>
            <FiArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Collections grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  )
}
