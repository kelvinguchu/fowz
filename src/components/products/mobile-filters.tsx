'use client'

import * as React from 'react'
import { FiSliders, FiX } from 'react-icons/fi'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function MobileFilters({ children }: Readonly<{ children: React.ReactNode }>) {
  const [open, setOpen] = React.useState(false)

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

  // Close when a filter link inside is activated (by click or keyboard).
  function handleActivate(event: React.SyntheticEvent) {
    if (event.type === 'keyup') {
      const key = (event as React.KeyboardEvent).key
      if (key !== 'Enter' && key !== ' ') return
    }
    if ((event.target as HTMLElement).closest('a')) setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open filters"
        aria-expanded={open}
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        className={cn(
          'fixed bottom-5 right-[3%] z-40 inline-flex size-14 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-[0_8px_32px_-8px_rgba(58,42,27,0.35)] transition-[opacity,transform] hover:border-primary hover:text-primary lg:hidden',
          open && 'pointer-events-none scale-95 opacity-0',
        )}
      >
        <FiSliders className="size-5" />
      </button>

      <div
        aria-hidden={!open}
        className={cn(
          'fixed inset-0 z-60 flex flex-col bg-background text-foreground transition-[opacity,transform] duration-300 ease-out lg:hidden',
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0',
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-[3%] py-4 sm:px-6">
          <h2 className="font-heading text-lg font-medium">Filters</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close filters"
            className="inline-flex size-11 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted"
          >
            <FiX className="size-6" />
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto px-[3%] py-6 sm:px-6"
          onClick={handleActivate}
          onKeyUp={handleActivate}
        >
          {children}
        </div>

        <div className="border-t border-border px-[3%] py-4 sm:px-6">
          <Button type="button" onClick={() => setOpen(false)} className="h-11 w-full rounded-xl">
            View results
          </Button>
        </div>
      </div>
    </>
  )
}
