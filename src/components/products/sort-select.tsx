'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PRODUCT_SORTS } from '@/lib/product-options'

export function SortSelect({ value }: Readonly<{ value: string }>) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function handleChange(next: string | null) {
    if (!next) return
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', next)
    params.delete('page')
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <Select value={value} onValueChange={handleChange}>
      <SelectTrigger
        size="default"
        aria-label="Sort products"
        className="w-44 data-[size=default]:h-10 sm:w-52"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {PRODUCT_SORTS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
