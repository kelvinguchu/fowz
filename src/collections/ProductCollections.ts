import type { CollectionConfig } from 'payload'

import { admins, adminsOrEditors, adminsOrEditorsOrPublished } from '@/access/roles'
import { seoField } from '@/fields/seo'
import { formatSlug } from '@/hooks/formatSlug'

export const ProductCollections: CollectionConfig = {
  slug: 'product-collections',
  labels: {
    singular: 'Collection',
    plural: 'Collections',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'featured', '_status', 'updatedAt'],
    group: 'Catalog',
    listSearchableFields: ['title', 'slug'],
  },
  access: {
    create: adminsOrEditors,
    read: adminsOrEditorsOrPublished,
    update: adminsOrEditors,
    delete: admins,
  },
  defaultSort: 'sortOrder',
  hooks: {
    beforeValidate: [formatSlug()],
  },
  versions: {
    drafts: true,
    maxPerDoc: 30,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: {
        position: 'sidebar',
      },
    },
    seoField,
  ],
}
