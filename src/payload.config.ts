import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { uploadthingStorage } from '@payloadcms/storage-uploadthing'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Materials } from './collections/Materials'
import { ProductCollections } from './collections/ProductCollections'
import { Products } from './collections/Products'
import { QuoteRequests } from './collections/QuoteRequests'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const databaseURL = process.env.DATABASE_URL_NON_SRV || process.env.DATABASE_URL || ''

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      title: 'Fowz Furniture & Finishing Admin',
      titleSuffix: ' | Fowz Furniture',
      description:
        'Manage products, collections, materials and quote requests for Fowz Furniture & Finishing.',
      icons: [
        {
          rel: 'icon',
          type: 'image/png',
          url: '/favicon.png',
        },
      ],
      openGraph: {
        title: 'Fowz Furniture & Finishing Admin',
        description: 'Handcrafted furniture and bespoke finishing.',
        siteName: 'Fowz Furniture & Finishing',
        images: [
          {
            url: '/logo.png',
            width: 1200,
            height: 630,
          },
        ],
      },
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo',
        Icon: '/components/admin/Icon',
      },
    },
  },
  collections: [Users, Media, Categories, ProductCollections, Materials, Products, QuoteRequests],
  editor: lexicalEditor(),
  email: resendAdapter({
    apiKey: process.env.RESEND_API_KEY || '',
    defaultFromAddress: process.env.FROM_EMAIL || 'onboarding@resend.dev',
    defaultFromName: process.env.FROM_NAME || 'Fowz Furniture',
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: databaseURL,
  }),
  sharp,
  plugins: [
    uploadthingStorage({
      collections: {
        media: true,
      },
      clientUploads: true,
      enabled: Boolean(process.env.UPLOADTHING_TOKEN),
      options: {
        token: process.env.UPLOADTHING_TOKEN,
        acl: 'public-read',
      },
    }),
  ],
})
