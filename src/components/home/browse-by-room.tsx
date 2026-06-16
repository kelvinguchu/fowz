import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { cn } from '@/lib/utils'

type Room = {
  name: string
  /** Matches the `roomTypes` select values on the products collection. */
  value: string
  image: string
  className?: string
}

const ROOMS: Room[] = [
  {
    name: 'Living Room',
    value: 'living-room',
    image: '/Images/living-room1.webp',
    className: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  },
  { name: 'Bedroom', value: 'bedroom', image: '/Images/bed3.webp' },
  { name: 'Dining', value: 'dining-room', image: '/Images/dinner-set2.webp' },
  { name: 'Office', value: 'office', image: '/Images/office1.webp' },
  { name: 'Custom & Built-in', value: 'custom-built-in', image: '/Images/chairpillows2.webp' },
]

export function BrowseByRoom() {
  return (
    <section className="bg-background py-8 md:py-10">
      <div className="w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28">
        {/* Heading */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 max-w-xl">
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Our Spaces</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Browse by room
            </h2>
          </div>

          <Link
            href="/collections"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:px-5"
          >
            <span className="sm:hidden">View all</span>
            <span className="hidden sm:inline">View all collections</span>
            <FiArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Bento grid */}
        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((room) => (
            <Link
              key={room.value}
              href={`/products?room=${room.value}`}
              className={cn(
                'group relative isolate overflow-hidden rounded-2xl',
                room.className,
              )}
            >
              <Image
                src={room.image}
                alt={`${room.name} furniture by Fowz`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Legibility scrim */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5">
                <h3 className="font-heading text-xl font-medium text-white">{room.name}</h3>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-primary">
                  <FiArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
