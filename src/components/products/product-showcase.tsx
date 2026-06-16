'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight, FiChevronRight } from 'react-icons/fi'

import type { Category, Material, Product, ProductCollection } from '@/payload-types'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'
import { resolveMedia, type ResolvedImage } from '@/lib/media'
import { ROOM_OPTIONS } from '@/lib/product-options'
import { Button } from '@/components/ui/button'

const STOCK_LABELS: Record<Product['stockStatus'], string> = {
  'in-stock': 'In stock',
  'made-to-order': 'Made to order',
  'limited-stock': 'Limited stock',
  'out-of-stock': 'Out of stock',
}

const ROOM_LABELS: Record<string, string> = Object.fromEntries(
  ROOM_OPTIONS.map((room) => [room.value, room.label]),
)

const HEX = /^#[0-9a-f]{6}$/i

type DimensionRow = { label: string; value: number }

/** Resolves a variant's swatch color from its finish material, or a hex color value. */
function variantSwatch(variant: NonNullable<Product['variants']>[number]): string | null {
  const finish = typeof variant.finish === 'object' && variant.finish ? variant.finish : null
  if (finish?.swatchColor) return finish.swatchColor
  if (variant.color && HEX.test(variant.color)) return variant.color
  return null
}

export function ProductShowcase({ product }: Readonly<{ product: Product }>) {
  const variants = product.variants ?? []
  const [variantIdx, setVariantIdx] = React.useState<number | null>(null)
  const [activeIdx, setActiveIdx] = React.useState(0)

  const selectedVariant = variantIdx === null ? null : variants[variantIdx]

  const baseImages = React.useMemo(() => {
    const imgs: ResolvedImage[] = []
    const featured = resolveMedia(product.featuredImage)
    if (featured) imgs.push(featured)
    for (const item of product.gallery ?? []) {
      const resolved = resolveMedia(item)
      if (resolved) imgs.push(resolved)
    }
    return imgs
  }, [product.featuredImage, product.gallery])

  const images = React.useMemo(() => {
    const variantImage = selectedVariant ? resolveMedia(selectedVariant.image) : null
    if (variantImage) {
      return [variantImage, ...baseImages.filter((i) => i.url !== variantImage.url)]
    }
    return baseImages
  }, [selectedVariant, baseImages])

  React.useEffect(() => {
    setActiveIdx(0)
  }, [variantIdx])

  const active = images[activeIdx] ?? images[0] ?? null

  const onSale = typeof product.salePrice === 'number' && product.salePrice < product.price
  const basePrice = onSale ? (product.salePrice as number) : product.price
  const adjustment = selectedVariant?.priceAdjustment ?? 0
  const price = basePrice + adjustment
  const originalPrice = onSale ? product.price + adjustment : null

  const category = (product.categories ?? []).find((c): c is Category => typeof c === 'object')
  const materials = (product.materials ?? []).filter((m): m is Material => typeof m === 'object')
  const collections = (product.collections ?? []).filter(
    (c): c is ProductCollection => typeof c === 'object',
  )
  const roomTypes = product.roomTypes ?? []

  const inStock = product.stockStatus === 'in-stock' || product.stockStatus === 'limited-stock'
  const showQuantity = inStock && (product.quantity ?? 0) > 0

  const dims = product.dimensions
  const unit = dims?.unit ?? 'cm'
  const dimensionRows: DimensionRow[] = [
    { label: 'Width', value: dims?.width ?? 0 },
    { label: 'Height', value: dims?.height ?? 0 },
    { label: 'Depth', value: dims?.depth ?? 0 },
    { label: 'Weight', value: dims?.weight ?? 0 },
  ].filter((row) => row.value > 0)

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Gallery */}
      <div>
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-muted">
          {active ? (
            <Image
              src={active.url}
              alt={active.alt || product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No image
            </div>
          )}
          {onSale && (
            <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm">
              Sale
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className="mt-4 grid grid-cols-5 gap-3">
            {images.map((img, i) => (
              <button
                key={`${img.url}-${i}`}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === activeIdx}
                className={cn(
                  'relative aspect-square overflow-hidden rounded-xl border-2 transition-colors',
                  i === activeIdx ? 'border-primary' : 'border-transparent hover:border-border',
                )}
              >
                <Image src={img.url} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <FiChevronRight className="size-3.5" />
          <Link href="/products" className="transition-colors hover:text-primary">
            Shop
          </Link>
          {category && (
            <>
              <FiChevronRight className="size-3.5" />
              <Link
                href={`/products?category=${category.slug}`}
                className="transition-colors hover:text-primary"
              >
                {category.title}
              </Link>
            </>
          )}
        </nav>

        <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl">
          {product.title}
        </h1>

        {/* Price */}
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold text-amber-700">{formatPrice(price)}</span>
          {originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Stock, quantity & lead time */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium',
              product.stockStatus === 'out-of-stock'
                ? 'bg-destructive/10 text-destructive'
                : 'bg-secondary/10 text-secondary',
            )}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {STOCK_LABELS[product.stockStatus]}
          </span>
          {showQuantity && (
            <span className="text-muted-foreground">{product.quantity} available</span>
          )}
          {product.leadTime && (
            <span className="text-muted-foreground">Lead time: {product.leadTime}</span>
          )}
        </div>

        {product.shortDescription && (
          <p className="mt-5 leading-relaxed text-muted-foreground">{product.shortDescription}</p>
        )}

        {/* Variants */}
        {variants.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">
              Options
              {selectedVariant && (
                <span className="ml-2 font-normal text-muted-foreground">
                  {selectedVariant.name}
                </span>
              )}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {variants.map((variant, i) => {
                const isActive = i === variantIdx
                const swatch = variantSwatch(variant)
                return (
                  <button
                    key={variant.id ?? `${variant.name}-${i}`}
                    type="button"
                    onClick={() => setVariantIdx(isActive ? null : i)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors',
                      isActive
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border text-foreground/80 hover:border-primary/50',
                    )}
                  >
                    {swatch && (
                      <span
                        className="size-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: swatch }}
                      />
                    )}
                    {variant.name}
                    {variant.priceAdjustment ? (
                      <span className="text-muted-foreground">
                        +{formatPrice(variant.priceAdjustment)}
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Materials & finishes */}
        {materials.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">Materials &amp; finishes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {materials.map((material) => (
                <span
                  key={material.id}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-foreground/80"
                >
                  {material.swatchColor && (
                    <span
                      className="size-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: material.swatchColor }}
                    />
                  )}
                  {material.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Dimensions */}
        {dimensionRows.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">Dimensions</p>
            <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
              {dimensionRows.map((row) => (
                <div key={row.label} className="bg-card p-3">
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {row.value}
                    {row.label === 'Weight' ? ' kg' : ` ${unit}`}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Rooms */}
        {roomTypes.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">Rooms</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {roomTypes.map((room) => (
                <Link
                  key={room}
                  href={`/products?room=${room}`}
                  className="rounded-full border border-border px-3 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                >
                  {ROOM_LABELS[room] ?? room}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Collections */}
        {collections.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">Part of</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1.5 text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  {collection.title}
                  <FiArrowUpRight className="size-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-8">
          <Button
            render={<Link href={`/contact?product=${product.slug}`} />}
            nativeButton={false}
            size="lg"
            className="h-12 w-full rounded-xl px-6 text-base sm:w-auto"
          >
            Request a Quote
            <FiArrowUpRight className="size-5" />
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          SKU: {selectedVariant?.sku || product.sku}
        </p>
      </div>
    </div>
  )
}
