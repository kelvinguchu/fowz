export type ProductSort = 'newest' | 'price-asc' | 'price-desc' | 'name'

export const PRODUCT_SORTS: { value: ProductSort; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A-Z' },
]

function isProductSort(value: string): value is ProductSort {
  return PRODUCT_SORTS.some((option) => option.value === value)
}

export function parseProductSort(value: string | undefined): ProductSort {
  if (value && isProductSort(value)) return value
  return 'newest'
}

/** Matches the `roomTypes` select options on the Products collection. */
export const ROOM_OPTIONS: { value: string; label: string }[] = [
  { value: 'living-room', label: 'Living Room' },
  { value: 'bedroom', label: 'Bedroom' },
  { value: 'dining-room', label: 'Dining Room' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'office', label: 'Office' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'entryway', label: 'Entryway' },
  { value: 'custom-built-in', label: 'Custom / Built-in' },
]
