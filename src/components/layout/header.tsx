'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAuth, getInitials } from '@/lib/auth-context'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'Collections', href: '/collections' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

function Logo({ inverted = false, className }: Readonly<{ inverted?: boolean; className?: string }>) {
  return (
    <Link
      href="/"
      aria-label="Fowz Furniture & Finishing — home"
      className={cn('inline-flex shrink-0', className)}
    >
      <Image
        src="/logo.png"
        alt="Fowz Furniture & Finishing"
        width={512}
        height={230}
        priority
        className={cn('h-9 w-auto transition-[filter] duration-300', inverted && 'brightness-0 invert')}
      />
    </Link>
  )
}

export function Header() {
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const initials = getInitials(user)

  // The transparent/white treatment only works over the homepage's dark hero.
  // Everywhere else (light pages), keep the header solid.
  const isHome = pathname === '/'
  const solid = scrolled || !isHome

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll + allow Escape to close while the menu is open.
  React.useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      globalThis.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
        scrolled ? 'px-0 pt-0' : 'px-3 pt-3 sm:px-4 sm:pt-6',
      )}
    >
      {/* Subtle backdrop so the pill pops against light pages (floating state only) */}
      {!isHome && !scrolled && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-foreground/[0.07] to-transparent"
        />
      )}

      <div
        className={cn(
          'mx-auto flex h-16 items-center justify-between gap-4 transition-all duration-500 ease-out',
          'backdrop-blur-xl backdrop-saturate-150',
          // Shape & position — floating pill at rest, full-width bar once scrolled
          scrolled
            ? 'max-w-full rounded-none border-x-0 border-t-0 border-b px-6 sm:px-8'
            : 'max-w-7xl rounded-2xl border px-3 pl-5',
          // Appearance — solid on inner pages / when scrolled, glass over the hero
          solid
            ? 'border-border bg-background/90 shadow-[0_4px_20px_-16px_rgba(58,42,27,0.35)]'
            : 'border-white/15 bg-white/10 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.35)]',
        )}
      >
        <Logo inverted={!solid} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors',
                solid ? 'text-foreground/70 hover:text-primary' : 'text-white/80 hover:text-white',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <Link
              href="/account"
              aria-label="Your account"
              className={cn(
                'inline-flex size-9 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                solid
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'border border-white/30 bg-white/15 text-white hover:bg-white/25',
              )}
            >
              {initials}
            </Link>
          ) : (
            <Link
              href="/login"
              className={cn(
                'hidden text-sm font-medium transition-colors sm:inline-flex',
                solid ? 'text-foreground/70 hover:text-primary' : 'text-white/80 hover:text-white',
              )}
            >
              Sign in
            </Link>
          )}

          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            className={cn(
              'hidden h-10 rounded-xl px-5 text-sm shadow-sm transition-colors sm:inline-flex',
              solid
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-white text-primary hover:bg-white/90',
            )}
          >
            Get a Quote
            <FiArrowUpRight className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className={cn(
              'rounded-xl lg:hidden',
              solid ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/15',
            )}
          >
            <FiMenu className="size-5" />
          </Button>
        </div>
      </div>

      {/* Creative full-screen mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          'fixed inset-0 z-60 flex flex-col bg-primary text-primary-foreground transition-[opacity,transform] duration-500 ease-out lg:hidden',
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <div className="flex items-center justify-between px-5 pt-5">
          <Logo inverted />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10"
          >
            <FiX className="size-6" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center px-5" aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
              className={cn(
                'group flex items-center justify-between border-b border-white/10 py-4 font-heading text-3xl font-medium text-white/90 transition-all duration-500 ease-out hover:text-white',
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
              )}
            >
              {link.label}
              <FiArrowUpRight className="size-6 text-white/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          ))}

          <Link
            href={user ? '/account' : '/login'}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${120 + NAV_LINKS.length * 60}ms` : '0ms' }}
            className={cn(
              'group flex items-center justify-between border-b border-white/10 py-4 font-heading text-3xl font-medium text-white/90 transition-all duration-500 ease-out hover:text-white',
              open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
            )}
          >
            {user ? 'Account' : 'Sign in'}
            <FiArrowUpRight className="size-6 text-white/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        </nav>

        <div className="space-y-3 px-5 pb-8">
          <Button
            render={<Link href="/contact" onClick={() => setOpen(false)} />}
            nativeButton={false}
            className="h-12 w-full rounded-xl bg-white text-base text-primary hover:bg-white/90"
          >
            Get a Quote
            <FiArrowUpRight className="size-5" />
          </Button>
          {user && (
            <button
              type="button"
              onClick={async () => {
                setOpen(false)
                await logout()
              }}
              className="w-full rounded-xl py-2 text-center text-sm text-white/70 transition-colors hover:text-white"
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
