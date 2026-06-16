import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import type { ProductCollection } from '@/payload-types'
import { resolveMedia } from '@/lib/media'

export function CollectionCard({ collection }: Readonly<{ collection: ProductCollection }>) {
  const image = resolveMedia(collection.heroImage)

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-secondary/40"
    >
      {/* Image */}
      <div className="relative aspect-3/2 overflow-hidden bg-muted">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt || collection.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No image
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-[0.7rem] font-medium tracking-[0.2em] text-secondary uppercase">
            Collection
          </p>
          <h3 className="mt-1.5 font-heading text-lg font-medium text-foreground">
            {collection.title}
          </h3>
        </div>

        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <FiArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  )
}
