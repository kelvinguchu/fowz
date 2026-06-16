'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const SLIDES = [
  { src: '/Images/living-room1.webp', alt: 'A warmly furnished living room by Fowz Furniture' },
  { src: '/Images/bed1.webp', alt: 'A handcrafted bedroom set by Fowz Furniture' },
  { src: '/Images/dinner-set4.webp', alt: 'A bespoke dining set by Fowz Furniture' },
  { src: '/Images/office1.webp', alt: 'A custom office workspace by Fowz Furniture' },
  { src: '/Images/bed2.webp', alt: 'An elegant bedroom finished by Fowz Furniture' },
  { src: '/Images/bed4.webp', alt: 'A cozy bedroom crafted by Fowz Furniture' },
] as const

const INTERVAL = 6000

function slideLayer(i: number, active: number, prev: number) {
  if (i === active) return 'z-20 opacity-100'
  if (i === prev) return 'z-10 opacity-100'
  return 'z-0 opacity-0'
}

export function Hero() {
  const [{ active, prev }, setSlide] = React.useState({ active: 0, prev: 0 })

  React.useEffect(() => {
    const media = globalThis.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    const id = globalThis.setInterval(() => {
      setSlide((s) => ({ active: (s.active + 1) % SLIDES.length, prev: s.active }))
    }, INTERVAL)
    return () => globalThis.clearInterval(id)
  }, [])

  return (
    <section className="relative isolate flex min-h-dvh items-end overflow-hidden bg-neutral-900 sm:items-center">
      {/* Cross-fading background slideshow — only the incoming image fades in over the
          previous one, so there is never a transparent gap (no white flash). */}
      <div className="absolute inset-0 -z-10">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            // First slide is the LCP (preloaded); the rest load eagerly in the
            // background so they're ready before their turn — no wait-to-show.
            priority={i === 0}
            loading={i === 0 ? undefined : 'eager'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            sizes="100vw"
            className={cn(
              'object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none',
              slideLayer(i, active, prev),
            )}
          />
        ))}
        {/* Mobile scrims — dark at top (header) and bottom (text), bright in the middle */}
        <div className="absolute inset-x-0 top-0 z-30 h-28 bg-linear-to-b from-black/55 to-transparent sm:hidden" />
        <div className="absolute inset-x-0 bottom-0 z-30 h-1/2 bg-linear-to-t from-black/80 via-black/25 to-transparent sm:hidden" />
        {/* Desktop scrims — left-weighted for the side-anchored content, right kept bright */}
        <div className="absolute inset-0 z-30 hidden bg-linear-to-r from-black/75 via-black/25 to-transparent to-65% sm:block" />
        <div className="absolute inset-x-0 bottom-0 z-30 hidden h-1/3 bg-linear-to-t from-black/25 to-transparent sm:block" />
      </div>

      <div className="w-full px-5 pb-14 sm:px-6 sm:pt-28 sm:pb-0 lg:px-12 xl:px-20 2xl:px-28">
        <div className="max-w-xl">
          <h1 className="font-heading text-3xl leading-[1.08] font-medium tracking-tight text-balance text-white sm:text-5xl lg:text-[3.75rem]">
            Furniture that roots your space in warmth
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
            Handcrafted furniture, built to last.
          </p>

          <div className="mt-6 flex flex-row gap-3 sm:mt-10 sm:items-center">
            <Button
              render={<Link href="/collections" />}
              nativeButton={false}
              size="lg"
              className="h-11 rounded-xl bg-white px-4 text-sm text-primary shadow-lg shadow-black/20 hover:bg-white/90 sm:h-12 sm:px-6 sm:text-base"
            >
              Collections
              <FiArrowUpRight className="size-4 sm:size-5" />
            </Button>
            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-11 rounded-xl border-white/30 bg-white/5 px-4 text-sm text-white backdrop-blur-md hover:border-white/50 hover:bg-white/15 hover:text-white sm:h-12 sm:px-6 sm:text-base"
            >
              Get a Quote
            </Button>
          </div>

          {/* Slide indicators */}
          <div className="mt-8 flex items-center gap-2.5 sm:mt-12">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setSlide((s) => ({ active: i, prev: s.active }))}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500 ease-out',
                  i === active ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
