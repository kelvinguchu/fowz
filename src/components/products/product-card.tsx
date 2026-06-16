import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import type { Product } from '@/payload-types'
import { formatPrice } from '@/lib/format'
import { resolveMedia } from '@/lib/media'

export function ProductCard({
  product,
  imageSizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw',
}: Readonly<{ product: Product; imageSizes?: string }>) {
  const image = resolveMedia(product.featuredImage)
  const onSale = typeof product.salePrice === 'number' && product.salePrice < product.price

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative block aspect-4/5 overflow-hidden rounded-3xl bg-muted"
    >
      {/* Image */}
      {image ? (
        <Image
          src={image.url}
          alt={image.alt || product.title}
          fill
          sizes={imageSizes}
          className="object-cover transition-transform duration-900 ease-out group-hover:scale-110"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          No image
        </div>
      )}

      {/* Top gradient — strengthens on hover for badge/arrow legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Sale badge */}
      {onSale && (
        <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm">
          Sale
        </span>
      )}

      {/* Quick-view arrow — reveals on hover, and stays visible on touch (no-hover) devices */}
      <span className="absolute top-4 right-4 inline-flex size-11 translate-y-1 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:bg-white group-hover:text-primary group-hover:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100">
        <FiArrowUpRight className="size-5" />
      </span>

      {/* Floating frosted info panel — fixed height across cards */}
      <div className="absolute inset-x-3 bottom-3">
        <div className="flex flex-col rounded-2xl border border-white/30 bg-background/80 p-4 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-500 group-hover:bg-background/90">
          {/* Product name — full width, clamped to two lines */}
          <h3 className="line-clamp-2 font-heading text-sm leading-snug font-medium text-foreground">
            {product.title}
          </h3>

          {/* Price — bottom-left corner */}
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-sm font-semibold text-amber-700">
              {formatPrice(onSale ? (product.salePrice as number) : product.price)}
            </span>
            {onSale && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
