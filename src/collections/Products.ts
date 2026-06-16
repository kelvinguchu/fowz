import type { CollectionConfig } from 'payload'

import { admins, adminsOrEditors, adminsOrEditorsOrPublished } from '@/access/roles'
import { seoField } from '@/fields/seo'
import { formatSlug } from '@/hooks/formatSlug'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {
    singular: 'Product',
    plural: 'Products',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'sku', 'price', 'stockStatus', 'featured', '_status', 'updatedAt'],
    group: 'Catalog',
    listSearchableFields: ['title', 'slug', 'sku'],
  },
  access: {
    create: adminsOrEditors,
    read: adminsOrEditorsOrPublished,
    update: adminsOrEditors,
    delete: admins,
  },
  defaultSort: '-updatedAt',
  hooks: {
    beforeValidate: [formatSlug()],
  },
  versions: {
    drafts: true,
    maxPerDoc: 50,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Product',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              index: true,
            },
            {
              name: 'shortDescription',
              type: 'textarea',
              label: 'Short description',
              maxLength: 260,
            },
            {
              name: 'description',
              type: 'richText',
            },
            {
              name: 'featuredImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Featured image',
            },
            {
              name: 'gallery',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
            },
          ],
        },
        {
          label: 'Catalog',
          fields: [
            {
              name: 'categories',
              type: 'relationship',
              relationTo: 'categories',
              hasMany: true,
              required: true,
              index: true,
              maxDepth: 2,
            },
            {
              name: 'collections',
              type: 'relationship',
              relationTo: 'product-collections',
              hasMany: true,
              index: true,
              maxDepth: 2,
            },
            {
              name: 'materials',
              type: 'relationship',
              relationTo: 'materials',
              hasMany: true,
              index: true,
              maxDepth: 2,
            },
            {
              name: 'roomTypes',
              type: 'select',
              label: 'Room types',
              hasMany: true,
              index: true,
              options: [
                { label: 'Living Room', value: 'living-room' },
                { label: 'Bedroom', value: 'bedroom' },
                { label: 'Dining Room', value: 'dining-room' },
                { label: 'Kitchen', value: 'kitchen' },
                { label: 'Office', value: 'office' },
                { label: 'Outdoor', value: 'outdoor' },
                { label: 'Entryway', value: 'entryway' },
                { label: 'Custom / Built-in', value: 'custom-built-in' },
              ],
            },
          ],
        },
        {
          label: 'Pricing & Inventory',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  type: 'number',
                  required: true,
                  index: true,
                  min: 0,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'salePrice',
                  type: 'number',
                  label: 'Sale price',
                  min: 0,
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'sku',
                  type: 'text',
                  label: 'SKU',
                  required: true,
                  unique: true,
                  index: true,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'stockStatus',
                  type: 'select',
                  label: 'Stock status',
                  required: true,
                  index: true,
                  defaultValue: 'made-to-order',
                  options: [
                    { label: 'In stock', value: 'in-stock' },
                    { label: 'Made to order', value: 'made-to-order' },
                    { label: 'Limited stock', value: 'limited-stock' },
                    { label: 'Out of stock', value: 'out-of-stock' },
                  ],
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'quantity',
                  type: 'number',
                  label: 'Available quantity',
                  min: 0,
                  defaultValue: 0,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'leadTime',
                  type: 'text',
                  label: 'Delivery lead time',
                  admin: {
                    placeholder: 'Example: 2-3 weeks',
                    width: '50%',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Furniture Details',
          fields: [
            {
              name: 'dimensions',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'width',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '25%',
                      },
                    },
                    {
                      name: 'height',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '25%',
                      },
                    },
                    {
                      name: 'depth',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '25%',
                      },
                    },
                    {
                      name: 'weight',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '25%',
                      },
                    },
                  ],
                },
                {
                  name: 'unit',
                  type: 'select',
                  defaultValue: 'cm',
                  options: [
                    { label: 'Centimeters', value: 'cm' },
                    { label: 'Inches', value: 'in' },
                  ],
                },
              ],
            },
            {
              name: 'variants',
              type: 'array',
              admin: {
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'sku',
                  type: 'text',
                  label: 'Variant SKU',
                },
                {
                  name: 'color',
                  type: 'text',
                },
                {
                  name: 'finish',
                  type: 'relationship',
                  relationTo: 'materials',
                },
                {
                  name: 'priceAdjustment',
                  type: 'number',
                  label: 'Price adjustment',
                  defaultValue: 0,
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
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
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    seoField,
  ],
}
