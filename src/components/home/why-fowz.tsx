import Image from 'next/image'
import { FiPenTool, FiDroplet, FiLayers, FiAward } from 'react-icons/fi'
import type { IconType } from 'react-icons'

type Feature = {
  icon: IconType
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: FiPenTool,
    title: 'Bespoke & Made-to-Order',
    description: 'Every piece is designed and built around your space, style and exact measurements.',
  },
  {
    icon: FiDroplet,
    title: 'Expert Finishing',
    description: 'Hand-applied finishes that bring out the grain and protect your furniture for years.',
  },
  {
    icon: FiLayers,
    title: 'Solid Materials',
    description: 'Quality hardwoods, premium fabrics and durable hardware — no shortcuts, no fakery.',
  },
  {
    icon: FiAward,
    title: 'Built to Last',
    description: 'Honest joinery and careful craftsmanship made to be passed down for generations.',
  },
]

export function WhyFowz() {
  return (
    <section className="bg-muted py-8 md:py-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          {/* Content */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Why Fowz</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Crafted to last a lifetime
            </h2>

            <div className="mt-8 lg:mt-10">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="flex gap-5 border-t border-border py-5 first:border-t-0 first:pt-0"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-medium text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative min-h-88 overflow-hidden rounded-3xl bg-background lg:min-h-0">
            <Image
              src="/Images/dinner-set2.webp"
              alt="Handcrafted furniture detail by Fowz"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
