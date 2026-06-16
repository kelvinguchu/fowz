'use client'

import * as React from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { FiSearch } from 'react-icons/fi'

import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

export function ProductsSearch({
  initialValue,
  className,
}: Readonly<{ initialValue: string; className?: string }>) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchParamsString = searchParams.toString()
  const [value, setValue] = React.useState(initialValue)
  const [isPending, startTransition] = React.useTransition()

  React.useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  // Debounce navigation so we don't query on every keystroke.
  React.useEffect(() => {
    const currentParams = new URLSearchParams(searchParamsString)
    const current = currentParams.get('q') ?? ''
    const next = value.trim()
    if (next === current) return

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParamsString)
      if (next) params.set('q', next)
      else params.delete('q')
      params.delete('page')

      const query = params.toString()
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
      })
    }, 500)

    return () => clearTimeout(timeout)
  }, [pathname, router, searchParamsString, value])

  return (
    <div className={cn('relative', className)}>
      <FiSearch className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search furniture…"
        aria-label="Search products"
        aria-busy={isPending}
        className={cn('h-10 pl-9', isPending && 'opacity-80')}
      />
    </div>
  )
}
