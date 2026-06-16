import Link from 'next/link'
import { FiCheck } from 'react-icons/fi'

import type { Category, Material } from '@/payload-types'
import { ROOM_OPTIONS } from '@/lib/product-options'
import { buildHref, getParam, type SearchParams } from '@/lib/query-string'
import { cn } from '@/lib/utils'

type Option = { value: string; label: string }

type GroupProps = {
  title: string
  paramKey: string
  options: Option[]
  pathname: string
  searchParams: SearchParams
}

function FilterGroup({
  title,
  paramKey,
  options,
  pathname,
  searchParams,
}: Readonly<GroupProps>) {
  if (options.length === 0) return null
  const selected = getParam(searchParams, paramKey)

  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {title}
      </h3>
      <ul className="mt-3 space-y-1">
        {options.map((option) => {
          const active = selected === option.value
          const href = buildHref(pathname, searchParams, {
            [paramKey]: active ? undefined : option.value,
            page: undefined,
          })

          return (
            <li key={option.value}>
              <Link
                href={href}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-foreground/80 hover:bg-muted',
                )}
              >
                {option.label}
                {active && <FiCheck className="size-4" />}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

type ProductFiltersProps = {
  categories: Category[]
  materials: Material[]
  pathname: string
  searchParams: SearchParams
}

export function ProductFilters({
  categories,
  materials,
  pathname,
  searchParams,
}: Readonly<ProductFiltersProps>) {
  const hasFilters = Boolean(
    getParam(searchParams, 'room') ||
      getParam(searchParams, 'category') ||
      getParam(searchParams, 'material'),
  )

  const clearHref = buildHref(pathname, searchParams, {
    room: undefined,
    category: undefined,
    material: undefined,
    page: undefined,
  })

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-medium text-foreground">Filters</h2>
        {hasFilters && (
          <Link href={clearHref} className="text-sm text-secondary underline-offset-4 hover:underline">
            Clear all
          </Link>
        )}
      </div>

      <FilterGroup
        title="Room"
        paramKey="room"
        options={ROOM_OPTIONS}
        pathname={pathname}
        searchParams={searchParams}
      />
      <FilterGroup
        title="Category"
        paramKey="category"
        options={categories.map((c) => ({ value: c.slug, label: c.title }))}
        pathname={pathname}
        searchParams={searchParams}
      />
      <FilterGroup
        title="Material / Finish"
        paramKey="material"
        options={materials.map((m) => ({ value: m.slug, label: m.title }))}
        pathname={pathname}
        searchParams={searchParams}
      />
    </div>
  )
}
