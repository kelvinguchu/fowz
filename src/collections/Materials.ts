import type { CollectionConfig } from 'payload'

import { admins, adminsOrEditors, adminsOrEditorsOrPublished } from '@/access/roles'
import { seoField } from '@/fields/seo'
import { formatSlug } from '@/hooks/formatSlug'

export const Materials: CollectionConfig = {
  slug: 'materials',
  labels: {
    singular: 'Material / Finish',
    plural: 'Materials / Finishes',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'featured', '_status', 'updatedAt'],
    group: 'Catalog',
    listSearchableFields: ['title', 'slug'],
  },
  access: {
    create: adminsOrEditors,
    read: adminsOrEditorsOrPublished,
    update: adminsOrEditors,
    delete: admins,
  },
  defaultSort: 'title',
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
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'wood',
      options: [
        { label: 'Wood', value: 'wood' },
        { label: 'Board', value: 'board' },
        { label: 'Fabric', value: 'fabric' },
        { label: 'Leather', value: 'leather' },
        { label: 'Metal', value: 'metal' },
        { label: 'Glass', value: 'glass' },
        { label: 'Finish', value: 'finish' },
        { label: 'Hardware', value: 'hardware' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 700,
    },
    {
      name: 'swatchColor',
      type: 'text',
      label: 'Swatch color',
      admin: {
        description: 'Use a hex value such as #59432c when this finish has a color swatch.',
      },
      validate: (value: null | string | string[] | undefined) => {
        if (!value || Array.isArray(value)) return true

        return /^#[0-9a-f]{6}$/i.test(value) || 'Enter a valid 6-digit hex color.'
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'careInstructions',
      type: 'richText',
      label: 'Care instructions',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    seoField,
  ],
}
