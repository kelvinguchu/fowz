import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { buildHref, type SearchParams } from '@/lib/query-string'

type Props = {
  page: number
  totalPages: number
  pathname: string
  searchParams: SearchParams
}

/** Windowed page list: first, last, and the current page ±1, with ellipses. */
function pageItems(current: number, total: number): (number | 'ellipsis')[] {
  const items: (number | 'ellipsis')[] = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || (p >= current - 1 && p <= current + 1)) {
      items.push(p)
    } else if (items.at(-1) !== 'ellipsis') {
      items.push('ellipsis')
    }
  }
  return items
}

export function ProductsPagination({ page, totalPages, pathname, searchParams }: Readonly<Props>) {
  if (totalPages <= 1) return null

  const hrefFor = (p: number) =>
    buildHref(pathname, searchParams, { page: p === 1 ? undefined : p })

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={hrefFor(Math.max(1, page - 1))}
            aria-disabled={page <= 1}
            className={page <= 1 ? 'pointer-events-none opacity-40' : undefined}
          />
        </PaginationItem>

        {pageItems(page, totalPages).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? `ellipsis-${i}` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink href={hrefFor(item)} isActive={item === page}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={hrefFor(Math.min(totalPages, page + 1))}
            aria-disabled={page >= totalPages}
            className={page >= totalPages ? 'pointer-events-none opacity-40' : undefined}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
