import Image from 'next/image'
import Link from 'next/link'
import {
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiMapPin,
  FiPhone,
  FiMail,
} from 'react-icons/fi'

import { Button } from '@/components/ui/button'

const FOOTER_NAV: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Shop', href: '/products' },
      { label: 'Collections', href: '/collections' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Shop by Room',
    links: [
      { label: 'Living Room', href: '/products?room=living-room' },
      { label: 'Bedroom', href: '/products?room=bedroom' },
      { label: 'Dining', href: '/products?room=dining-room' },
      { label: 'Office', href: '/products?room=office' },
    ],
  },
]

const CONTACT = [
  { icon: FiMapPin, label: 'Nairobi, Kenya' },
  { icon: FiPhone, label: '+254 700 000 000', href: 'tel:+254700000000' },
  { icon: FiMail, label: 'hello@fowzfurniture.com', href: 'mailto:hello@fowzfurniture.com' },
]

const SOCIALS = [
  { icon: FiInstagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: FiFacebook, label: 'Facebook', href: 'https://facebook.com' },
]

const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Quote CTA band */}
      <div className="border-b border-white/10">
        <div
          className={`${GUTTER} flex flex-col gap-5 py-8 sm:gap-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12`}
        >
          <div className="min-w-0 lg:max-w-xl">
            <h2 className="font-heading text-2xl font-medium tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Ready to furnish your space?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70 sm:mt-3 sm:text-base">
              Tell us what you have in mind and we&apos;ll put together a tailored quote.
            </p>
          </div>
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            className="h-11 w-full shrink-0 rounded-xl bg-white px-6 text-sm text-primary hover:bg-white/90 sm:h-12 sm:w-auto sm:text-base"
          >
            Get a Quote
            <FiArrowUpRight className="size-5" />
          </Button>
        </div>
      </div>

      {/* Main */}
      <div
        className={`${GUTTER} grid grid-cols-2 gap-10 py-14 md:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]`}
      >
        {/* Brand */}
        <div className="col-span-2 space-y-5 md:col-span-3 lg:col-span-1">
          <Image
            src="/logo.png"
            alt="Fowz Furniture & Finishing"
            width={512}
            height={230}
            className="h-14 w-auto brightness-0 invert sm:h-18"
          />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Handcrafted furniture and bespoke finishing — built to bring warmth, comfort and
            character to every space.
          </p>
          <div className="flex gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-primary-foreground/80 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        {FOOTER_NAV.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-primary-foreground/50 uppercase">
              {col.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em] text-primary-foreground/50 uppercase">
            Get in touch
          </h3>
          <ul className="mt-5 space-y-4">
            {CONTACT.map(({ icon: Icon, label, href }) => (
              <li
                key={label}
                className="flex items-start gap-3 text-sm text-primary-foreground/80"
              >
                <Icon className="mt-0.5 size-4 shrink-0 text-primary-foreground/50" />
                {href ? (
                  <a href={href} className="transition-colors hover:text-primary-foreground">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar — mobile: stacked full-width rows; sm+: single line */}
      <div className="border-t border-white/10">
        <div
          className={`${GUTTER} flex flex-col gap-3 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:py-6 sm:text-sm`}
        >
          <p className="w-full leading-snug">
            © {new Date().getFullYear()} Fowz Furniture &amp; Finishing. All rights reserved.
          </p>
          <div className="flex w-full flex-row items-center justify-between gap-4 sm:w-auto sm:justify-start sm:gap-6">
            <Link href="/privacy" className="transition-colors hover:text-primary-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-primary-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
