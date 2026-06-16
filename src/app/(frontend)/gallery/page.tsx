import { readdir } from 'node:fs/promises'
import path from 'node:path'
import Image from 'next/image'
import sharp from 'sharp'

import { generatedOgMetadata } from '@/lib/og'

const description = 'A look at furniture and finishing crafted by Fowz.'

export const metadata = {
  title: 'Gallery — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'Gallery — Fowz Furniture & Finishing',
    description,
    imageTitle: 'Our work',
    eyebrow: 'Gallery',
  }),
}

const GUTTER = 'w-full px-4 sm:px-6 lg:px-8 xl:px-10'

type GalleryImage = { src: string; width: number; height: number }

async function getGalleryImages(): Promise<GalleryImage[]> {
  const dir = path.join(process.cwd(), 'public', 'Images')
  try {
    const files = (await readdir(dir))
      .filter((file) => /\.(webp|jpe?g|png)$/i.test(file))
      .sort((a, b) => a.localeCompare(b))

    return Promise.all(
      files.map(async (file) => {
        const { width, height } = await sharp(path.join(dir, file)).metadata()
        return { src: `/Images/${file}`, width: width ?? 800, height: height ?? 800 }
      }),
    )
  } catch {
    return []
  }
}

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-12`}>
        <div className="flex items-center gap-3 text-secondary">
          <span className="h-px w-10 bg-secondary/50" />
          <span className="text-xs font-medium tracking-[0.28em] uppercase">Gallery</span>
        </div>
        <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Our work
        </h1>

        {/* Masonry — columns adapt by breakpoint, each image keeps its own shape */}
        <div className="mt-10 columns-2 gap-3 [column-fill:balance] sm:columns-3 lg:columns-4 2xl:columns-5">
          {images.map((img, i) => (
            <div
              key={img.src}
              className="group mb-3 break-inside-avoid overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={img.src}
                width={img.width}
                height={img.height}
                alt={`Fowz furniture & finishing — piece ${i + 1}`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                loading="lazy"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
