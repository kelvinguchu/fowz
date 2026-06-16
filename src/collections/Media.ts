import type { CollectionConfig } from 'payload'

const uploadthingFileURL = (key: unknown) =>
  typeof key === 'string' && key.length > 0 ? `https://utfs.io/f/${key}` : undefined

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterRead: [
      ({ doc }) => {
        const directURL = uploadthingFileURL((doc as Record<string, unknown>)._key)

        if (directURL) {
          doc.url = directURL
        }

        return doc
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
