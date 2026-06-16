import type { CollectionBeforeValidateHook } from 'payload'

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const formatSlug =
  (sourceField = 'title'): CollectionBeforeValidateHook =>
  ({ data }) => {
    if (!data) return data

    const values = data as Record<string, unknown>
    const existingSlug = typeof values.slug === 'string' ? values.slug : ''
    const sourceValue = typeof values[sourceField] === 'string' ? values[sourceField] : ''

    if (existingSlug) {
      values.slug = slugify(existingSlug)
      return values
    }

    if (sourceValue) {
      values.slug = slugify(sourceValue)
    }

    return values
  }
