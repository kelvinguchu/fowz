import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { resolveMedia } from '@/lib/media'
import { ogImageUrl } from '@/lib/og'
import { ProductShowcase } from '@/components/products/product-showcase'
import { ProductCard } from '@/components/products/product-card'

const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

function getFirstProductImage(product: Awaited<ReturnType<typeof getProductBySlug>>) {
  if (!product) return null

  const featured = resolveMedia(product.featuredImage)
  if (featured) return featured

  for (const item of product.gallery ?? []) {
    const image = resolveMedia(item)
    if (image) return image
  }

  return null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product not found — Fowz Furniture' }

  // Use the product's first image as the OG image; fall back to a generated one.
  const image = getFirstProductImage(product)
  const ogImage = image
    ? { url: image.url, width: image.width, height: image.height, alt: image.alt || product.title }
    : ogImageUrl(product.title, 'Furniture')

  return {
    title: `${product.title} — Fowz Furniture & Finishing`,
    description: product.shortDescription ?? undefined,
    openGraph: {
      title: product.title,
      description: product.shortDescription ?? undefined,
      type: 'website',
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function ProductPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) notFound()

  const related = await getRelatedProducts(product, 4)

  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-12`}>
        <ProductShowcase product={product} />

        {product.description && (
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-medium tracking-tight text-foreground">
              Details
            </h2>
            <div className="mt-5 max-w-3xl leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:text-foreground [&_li]:mb-1 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
              <RichText data={product.description} />
            </div>
          </div>
        )}
      </div>

      {related.length > 0 && (
        <section className="bg-muted py-8 md:py-10">
          <div className={GUTTER}>
            <h2 className="font-heading text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              You may also like
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 md:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  imageSizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
