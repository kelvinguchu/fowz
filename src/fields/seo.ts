import type { GroupField } from 'payload'

export const seoField: GroupField = {
  name: 'seo',
  type: 'group',
  admin: {
    position: 'sidebar',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta title',
      maxLength: 70,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta description',
      maxLength: 160,
    },
  ],
}
