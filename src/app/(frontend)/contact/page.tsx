import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

import { getProductBySlug } from '@/lib/products'
import { generatedOgMetadata } from '@/lib/og'
import { getParam, type SearchParams } from '@/lib/query-string'
import { QuoteForm } from '@/components/contact/quote-form'

const description = 'Request a tailored quote for handcrafted furniture and bespoke finishing.'

export const metadata = {
  title: 'Get a Quote — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'Get a Quote — Fowz Furniture & Finishing',
    description,
    imageTitle: "Let's build something for your space",
    eyebrow: 'Get a Quote',
  }),
}

const GUTTER = 'w-full px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

const CONTACT = [
  { icon: FiMapPin, label: 'Nairobi, Kenya' },
  { icon: FiPhone, label: '+254 700 000 000', href: 'tel:+254700000000' },
  { icon: FiMail, label: 'hello@fowzfurniture.com', href: 'mailto:hello@fowzfurniture.com' },
]

const STEPS = [
  { title: 'Tell us what you need', text: 'Share your piece, space, finishes and timeline.' },
  { title: 'We prepare your quote', text: 'Our team reviews and sends a tailored quote.' },
  { title: 'We craft & deliver', text: 'Once approved, we build and deliver to your door.' },
]

export default async function ContactPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<SearchParams>
}>) {
  const sp = await searchParams
  const slug = getParam(sp, 'product')
  const product = slug ? await getProductBySlug(slug) : null
  const productInfo = product ? { id: product.id, title: product.title } : null

  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-14`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          {/* Intro & contact */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Get a Quote</span>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              Let&apos;s build something for your space
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Tell us about the piece or project you have in mind and we&apos;ll put together a
              tailored quote — no obligation.
            </p>

            <ol className="mt-8 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{step.title}</p>
                    <p className="text-sm text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 space-y-3 border-t border-border pt-6">
              {CONTACT.map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-3 text-sm text-foreground/80">
                  <Icon className="size-4 shrink-0 text-secondary" />
                  {href ? (
                    <a href={href} className="transition-colors hover:text-primary">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <QuoteForm product={productInfo} />
          </div>
        </div>
      </div>
    </div>
  )
}
