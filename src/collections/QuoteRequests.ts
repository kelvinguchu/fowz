import type { CollectionConfig } from 'payload'

import { admins, adminsOrEditors, adminsOrEditorsFieldAccess, anyone } from '@/access/roles'

export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: {
    singular: 'Quote Request',
    plural: 'Quote Requests',
  },
  admin: {
    useAsTitle: 'customerName',
    defaultColumns: ['customerName', 'phone', 'status', 'budget', 'createdAt'],
    group: 'Sales',
  },
  access: {
    create: anyone,
    read: adminsOrEditors,
    update: adminsOrEditors,
    delete: admins,
  },
  defaultSort: '-createdAt',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Customer',
          fields: [
            {
              name: 'customerName',
              type: 'text',
              label: 'Customer name',
              required: true,
            },
            {
              name: 'email',
              type: 'email',
            },
            {
              name: 'phone',
              type: 'text',
              required: true,
            },
            {
              name: 'customerAccount',
              type: 'relationship',
              relationTo: 'users',
              label: 'Customer account',
              maxDepth: 1,
              access: {
                create: adminsOrEditorsFieldAccess,
                update: adminsOrEditorsFieldAccess,
              },
            },
            {
              name: 'deliveryLocation',
              type: 'group',
              label: 'Delivery location',
              fields: [
                {
                  name: 'address',
                  type: 'textarea',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'city',
                      type: 'text',
                      admin: {
                        width: '50%',
                      },
                    },
                    {
                      name: 'country',
                      type: 'text',
                      defaultValue: 'Kenya',
                      admin: {
                        width: '50%',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Request',
          fields: [
            {
              name: 'items',
              type: 'array',
              minRows: 1,
              labels: {
                singular: 'Item',
                plural: 'Items',
              },
              fields: [
                {
                  name: 'product',
                  type: 'relationship',
                  relationTo: 'products',
                  maxDepth: 1,
                },
                {
                  name: 'productName',
                  type: 'text',
                  label: 'Product name',
                  admin: {
                    description: 'Use this for custom furniture or when no catalog product is selected.',
                  },
                },
                {
                  name: 'quantity',
                  type: 'number',
                  required: true,
                  min: 1,
                  defaultValue: 1,
                },
                {
                  name: 'customizationNotes',
                  type: 'textarea',
                  label: 'Customization notes',
                },
              ],
            },
            {
              name: 'message',
              type: 'textarea',
              required: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'budget',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'timeline',
                  type: 'select',
                  admin: {
                    width: '50%',
                  },
                  options: [
                    { label: 'As soon as possible', value: 'asap' },
                    { label: 'This month', value: 'this-month' },
                    { label: '1-3 months', value: 'one-to-three-months' },
                    { label: 'Flexible', value: 'flexible' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Quoted', value: 'quoted' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      label: 'Assigned to',
      access: {
        create: adminsOrEditorsFieldAccess,
        update: adminsOrEditorsFieldAccess,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      label: 'Internal notes',
      access: {
        read: adminsOrEditorsFieldAccess,
        create: adminsOrEditorsFieldAccess,
        update: adminsOrEditorsFieldAccess,
      },
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
