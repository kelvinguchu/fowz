import { FiLayers } from 'react-icons/fi'

import { getCollections } from '@/lib/collections'
import { generatedOgMetadata } from '@/lib/og'
import { CollectionCard } from '@/components/collections/collection-card'

const description = 'Explore our curated furniture collections.'

export const metadata = {
  title: 'Collections — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'Collections — Fowz Furniture & Finishing',
    description,
    imageTitle: 'Our collections',
    eyebrow: 'Curated',
  }),
}

const GUTTER = 'w-full px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

export default async function CollectionsPage() {
  const collections = await getCollections()

  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-12`}>
        <div className="flex items-center gap-3 text-secondary">
          <span className="h-px w-10 bg-secondary/50" />
          <span className="text-xs font-medium tracking-[0.28em] uppercase">Curated</span>
        </div>
        <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Our collections
        </h1>

        {collections.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20 text-center">
            <FiLayers className="size-8 text-muted-foreground" />
            <p className="mt-4 font-heading text-lg font-medium text-foreground">
              No collections yet
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Our curated collections will appear here soon.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
