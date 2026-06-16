import type { CollectionConfig } from 'payload'

import { admins, adminsOrEditors, adminsOrEditorsOrPublished } from '@/access/roles'
import { seoField } from '@/fields/seo'
import { formatSlug } from '@/hooks/formatSlug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Category',
    plural: 'Categories',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'parent', 'featured', '_status', 'updatedAt'],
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
      type: 'textarea',
      maxLength: 500,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        position: 'sidebar',
      },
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
