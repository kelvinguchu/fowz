const priceFormatter = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0,
})

/** Formats a numeric amount as Kenyan Shillings, e.g. `KES 45,000`. */
export function formatPrice(value: number): string {
  return priceFormatter.format(value)
}
