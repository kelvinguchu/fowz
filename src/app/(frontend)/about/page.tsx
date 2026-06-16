import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { Button } from '@/components/ui/button'
import { generatedOgMetadata } from '@/lib/og'

const description =
  'Fowz Furniture & Finishing crafts handmade furniture and bespoke finishing, built to last and made to order in Kenya.'

export const metadata = {
  title: 'About — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'About — Fowz Furniture & Finishing',
    description,
    imageTitle: 'Furniture made to be lived with',
    eyebrow: 'About Us',
  }),
}

const GUTTER = 'w-full px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

const PROCESS = [
  { title: 'Consult', text: 'We start with your space, your needs and the way you want to live.' },
  { title: 'Design', text: 'We turn that into a clear plan and a tailored, no-obligation quote.' },
  { title: 'Craft', text: 'Our makers build your piece by hand from honest, quality materials.' },
  { title: 'Finish & deliver', text: 'We finish, protect and deliver it ready to enjoy.' },
]

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Intro */}
      <section className={`${GUTTER} pt-28 pb-8 md:pb-10`}>
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-secondary">
            <span className="h-px w-10 bg-secondary/50" />
            <span className="text-xs font-medium tracking-[0.28em] uppercase">About Us</span>
          </div>
          <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Furniture made to be lived with
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Fowz Furniture &amp; Finishing is a Kenyan workshop crafting furniture and bespoke
            finishing for homes and workspaces. Every piece is made to order — shaped around your
            space and built to last.
          </p>
        </div>

        <div className="relative mt-10 aspect-video overflow-hidden rounded-3xl bg-muted">
          <Image
            src="/Images/office.webp"
            alt="A workspace furnished by Fowz"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Story */}
      <section className="bg-muted py-8 md:py-10">
        <div className={GUTTER}>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="relative order-last aspect-4/5 overflow-hidden rounded-3xl bg-background lg:order-first">
              <Image
                src="/Images/dinner-set2.webp"
                alt="Handcrafted furniture detail by Fowz"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 text-secondary">
                <span className="h-px w-10 bg-secondary/50" />
                <span className="text-xs font-medium tracking-[0.28em] uppercase">Our craft</span>
              </div>
              <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl">
                Built by hand, finished with care
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We believe good furniture should feel considered — solid where it counts, warm to
                the touch, and finished to bring out the natural character of the material. We work
                with quality hardwoods, durable fabrics and dependable hardware, and we finish every
                piece by hand.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Because everything is made to order, we can tailor dimensions, finishes and details
                to your home — whether it&apos;s a single statement piece or a full fit-out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${GUTTER} py-8 md:py-10`}>
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-secondary">
            <span className="h-px w-10 bg-secondary/50" />
            <span className="text-xs font-medium tracking-[0.28em] uppercase">How we work</span>
          </div>
          <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl">
            From idea to installed
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <div key={step.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-medium text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div
          className={`${GUTTER} flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between`}
        >
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-primary-foreground/70">
              Tell us what you&apos;re looking for and we&apos;ll put together a tailored quote.
            </p>
          </div>
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            className="h-12 shrink-0 rounded-xl bg-white px-6 text-base text-primary hover:bg-white/90"
          >
            Get a Quote
            <FiArrowUpRight className="size-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}
