import 'dotenv/config'

import fs from 'fs'
import path from 'path'
import { spawnSync } from 'child_process'
import { createHmac, randomBytes } from 'crypto'
import { createRequire } from 'module'
import { fileURLToPath, pathToFileURL } from 'url'

import { getPayload } from 'payload'

import config from '../src/payload.config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const root = path.resolve(dirname, '..')
const imagesDir = path.join(root, 'public', 'Images')
const localMediaDir = path.join(root, 'media')
const require = createRequire(import.meta.url)
const { MongoClient, ObjectId } = require('../node_modules/.pnpm/mongodb@6.20.0/node_modules/mongodb') as {
  MongoClient: new (url: string, options?: Record<string, unknown>) => {
    close: () => Promise<void>
    connect: () => Promise<void>
    db: () => {
      collection: (name: string) => {
        countDocuments: () => Promise<number>
        deleteMany: (query: Record<string, unknown>) => Promise<unknown>
        find: (query: Record<string, unknown>) => {
          project: <T>(projection: Record<string, unknown>) => {
            toArray: () => Promise<T[]>
          }
        }
        insertMany: (docs: Record<string, unknown>[]) => Promise<unknown>
        insertOne: (doc: Record<string, unknown>) => Promise<unknown>
      }
    }
  }
  ObjectId: new (id?: string) => { toHexString: () => string }
}
const sharp = require('../node_modules/.pnpm/sharp@0.34.2/node_modules/sharp') as typeof import('sharp')

const richText = (text: string) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [{ type: 'text', text, version: 1 }],
      },
    ],
  },
})

const media = [
  ['living-room1.webp', 'Styled living room furniture set'],
  ['bed.webp', 'Upholstered bed with wooden frame'],
  ['bed1.webp', 'Bedroom furniture detail'],
  ['bed2.webp', 'Bedroom furniture angle'],
  ['bed3.webp', 'Compact bedroom setup'],
  ['chair.webp', 'Modern accent chair'],
  ['chair1.webp', 'Wooden dining chair'],
  ['chairpillows.webp', 'Lounge chair with pillows'],
  ['chairpillows2.webp', 'Lounge chair detail'],
  ['dinner-set.webp', 'Dining table and chairs set'],
  ['dinner-set2.webp', 'Dining set detail'],
  ['dinner-set3.webp', 'Dining room set angle'],
  ['office.webp', 'Office furniture setup'],
  ['office1.webp', 'Workspace furniture setup'],
  ['small-bed.webp', 'Compact bed design'],
  ['KVK04635.webp', 'Custom fitted storage unit'],
  ['KVK04643.webp', 'Custom furniture finish detail'],
] as const

const categories = [
  {
    title: 'Sofas & Lounge Sets',
    slug: 'sofas-lounge-sets',
    description: 'Comfortable living room seating, lounge chairs, and sofa sets.',
    image: 'living-room1.webp',
    featured: true,
    sortOrder: 10,
  },
  {
    title: 'Beds & Bedroom Furniture',
    slug: 'beds-bedroom-furniture',
    description: 'Beds, bedroom sets, and compact bedroom solutions.',
    image: 'bed.webp',
    featured: true,
    sortOrder: 20,
  },
  {
    title: 'Dining Sets',
    slug: 'dining-sets',
    description: 'Dining tables, dining chairs, and coordinated dining room sets.',
    image: 'dinner-set.webp',
    featured: true,
    sortOrder: 30,
  },
  {
    title: 'Chairs',
    slug: 'chairs',
    description: 'Accent chairs, dining chairs, lounge chairs, and occasional seating.',
    image: 'chair.webp',
    featured: true,
    sortOrder: 40,
  },
  {
    title: 'Office Furniture',
    slug: 'office-furniture',
    description: 'Desks, workstations, storage, and office seating.',
    image: 'office.webp',
    featured: true,
    sortOrder: 50,
  },
  {
    title: 'Custom Finishing',
    slug: 'custom-finishing',
    description: 'Custom furniture finishing, refinishing, and made-to-measure work.',
    image: 'KVK04635.webp',
    featured: false,
    sortOrder: 60,
  },
]

const productCollections = [
  {
    title: 'Living Room Collection',
    slug: 'living-room-collection',
    description: 'Coordinated pieces for warm, practical living rooms.',
    heroImage: 'living-room1.webp',
    featured: true,
    sortOrder: 10,
  },
  {
    title: 'Bedroom Essentials',
    slug: 'bedroom-essentials',
    description: 'Beds and bedroom furniture for everyday comfort.',
    heroImage: 'bed1.webp',
    featured: true,
    sortOrder: 20,
  },
  {
    title: 'Dining Room Sets',
    slug: 'dining-room-sets',
    description: 'Dining tables and chairs designed to work as complete sets.',
    heroImage: 'dinner-set2.webp',
    featured: true,
    sortOrder: 30,
  },
  {
    title: 'Work From Home',
    slug: 'work-from-home',
    description: 'Office furniture for focused home and studio workspaces.',
    heroImage: 'office1.webp',
    featured: true,
    sortOrder: 40,
  },
  {
    title: 'Custom Made Furniture',
    slug: 'custom-made-furniture',
    description: 'Furniture and finishing work tailored to your space.',
    heroImage: 'KVK04635.webp',
    featured: false,
    sortOrder: 50,
  },
]

const materials = [
  ['Mahogany Wood', 'mahogany-wood', 'wood', 'A durable hardwood with a rich warm tone for premium furniture.', '#6b3f24', true],
  ['Walnut Finish', 'walnut-finish', 'finish', 'A deep walnut look suited to modern and classic interiors.', '#59432c', true],
  ['Oak Finish', 'oak-finish', 'finish', 'A lighter natural wood finish for clean contemporary spaces.', '#b58a5a', true],
  ['MDF Board', 'mdf-board', 'board', 'A stable engineered board for cabinetry and fitted furniture.', '#c9b79a', false],
  ['Velvet Fabric', 'velvet-fabric', 'fabric', 'Soft upholstery fabric for accent chairs, sofas, and headboards.', '#36544a', true],
  ['Leather Upholstery', 'leather-upholstery', 'leather', 'Durable upholstery option for lounge and office pieces.', '#3a2a1b', false],
  ['Matte Lacquer', 'matte-lacquer', 'finish', 'Low-sheen protective finish for a quiet modern look.', '#f1eee8', false],
  ['Gloss Lacquer', 'gloss-lacquer', 'finish', 'High-sheen finish for statement furniture and cabinetry.', '#ffffff', false],
  ['Glass Top', 'glass-top', 'glass', 'Clear glass tops for dining, coffee, and side tables.', '#d8eef2', false],
  ['Brass Hardware', 'brass-hardware', 'hardware', 'Warm metallic handles and furniture hardware.', '#b08d57', false],
] as const

const products = [
  {
    title: 'Contemporary Living Room Sofa Set',
    slug: 'contemporary-living-room-sofa-set',
    sku: 'FOWZ-LIV-001',
    price: 185000,
    salePrice: 169000,
    shortDescription: 'A warm, comfortable sofa set for a modern family living room.',
    image: 'living-room1.webp',
    gallery: ['living-room1.webp', 'chairpillows.webp'],
    categories: ['sofas-lounge-sets'],
    collections: ['living-room-collection'],
    materials: ['walnut-finish', 'velvet-fabric'],
    roomTypes: ['living-room'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-4 weeks',
    featured: true,
    dimensions: { width: 280, height: 82, depth: 95, weight: 85, unit: 'cm' },
  },
  {
    title: 'Upholstered Queen Bed Frame',
    slug: 'upholstered-queen-bed-frame',
    sku: 'FOWZ-BED-001',
    price: 98000,
    shortDescription: 'A padded bed frame with a clean headboard and solid support.',
    image: 'bed.webp',
    gallery: ['bed.webp', 'bed1.webp', 'bed2.webp'],
    categories: ['beds-bedroom-furniture'],
    collections: ['bedroom-essentials'],
    materials: ['mahogany-wood', 'velvet-fabric'],
    roomTypes: ['bedroom'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-3 weeks',
    featured: true,
    dimensions: { width: 160, height: 115, depth: 210, weight: 70, unit: 'cm' },
  },
  {
    title: 'Compact Guest Bed',
    slug: 'compact-guest-bed',
    sku: 'FOWZ-BED-002',
    price: 72000,
    shortDescription: 'A compact bed option for guest rooms and smaller bedrooms.',
    image: 'small-bed.webp',
    gallery: ['small-bed.webp', 'bed3.webp'],
    categories: ['beds-bedroom-furniture'],
    collections: ['bedroom-essentials'],
    materials: ['mdf-board', 'oak-finish'],
    roomTypes: ['bedroom'],
    stockStatus: 'limited-stock',
    quantity: 2,
    leadTime: '1-2 weeks',
    featured: false,
    dimensions: { width: 120, height: 95, depth: 200, weight: 52, unit: 'cm' },
  },
  {
    title: 'Six Seater Dining Set',
    slug: 'six-seater-dining-set',
    sku: 'FOWZ-DIN-001',
    price: 145000,
    salePrice: 132000,
    shortDescription: 'A complete dining table and chair set for family meals.',
    image: 'dinner-set.webp',
    gallery: ['dinner-set.webp', 'dinner-set2.webp', 'dinner-set3.webp'],
    categories: ['dining-sets'],
    collections: ['dining-room-sets'],
    materials: ['mahogany-wood', 'walnut-finish'],
    roomTypes: ['dining-room'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '3-4 weeks',
    featured: true,
    dimensions: { width: 180, height: 76, depth: 90, weight: 95, unit: 'cm' },
  },
  {
    title: 'Modern Accent Chair',
    slug: 'modern-accent-chair',
    sku: 'FOWZ-CHR-001',
    price: 38000,
    shortDescription: 'A versatile accent chair for living rooms, bedrooms, or lounges.',
    image: 'chair.webp',
    gallery: ['chair.webp', 'chair1.webp'],
    categories: ['chairs'],
    collections: ['living-room-collection'],
    materials: ['oak-finish', 'velvet-fabric'],
    roomTypes: ['living-room', 'bedroom'],
    stockStatus: 'in-stock',
    quantity: 4,
    leadTime: '3-7 days',
    featured: true,
    dimensions: { width: 68, height: 82, depth: 72, weight: 18, unit: 'cm' },
  },
  {
    title: 'Pillow Lounge Chair',
    slug: 'pillow-lounge-chair',
    sku: 'FOWZ-CHR-002',
    price: 52000,
    shortDescription: 'A relaxed lounge chair with cushions for reading corners and lounges.',
    image: 'chairpillows.webp',
    gallery: ['chairpillows.webp', 'chairpillows2.webp'],
    categories: ['sofas-lounge-sets', 'chairs'],
    collections: ['living-room-collection'],
    materials: ['walnut-finish', 'velvet-fabric'],
    roomTypes: ['living-room'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-3 weeks',
    featured: false,
    dimensions: { width: 82, height: 86, depth: 88, weight: 24, unit: 'cm' },
  },
  {
    title: 'Executive Office Desk',
    slug: 'executive-office-desk',
    sku: 'FOWZ-OFF-001',
    price: 118000,
    shortDescription: 'A practical office desk with a warm wood finish and generous work surface.',
    image: 'office.webp',
    gallery: ['office.webp', 'office1.webp'],
    categories: ['office-furniture'],
    collections: ['work-from-home'],
    materials: ['mdf-board', 'walnut-finish', 'brass-hardware'],
    roomTypes: ['office'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-4 weeks',
    featured: true,
    dimensions: { width: 160, height: 76, depth: 75, weight: 65, unit: 'cm' },
  },
  {
    title: 'Custom Built-in Storage Unit',
    slug: 'custom-built-in-storage-unit',
    sku: 'FOWZ-CUS-001',
    price: 155000,
    shortDescription: 'A made-to-measure storage unit for living rooms, bedrooms, or offices.',
    image: 'KVK04635.webp',
    gallery: ['KVK04635.webp', 'KVK04643.webp'],
    categories: ['custom-finishing', 'office-furniture'],
    collections: ['custom-made-furniture'],
    materials: ['mdf-board', 'matte-lacquer', 'brass-hardware'],
    roomTypes: ['custom-built-in', 'office'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '3-6 weeks',
    featured: false,
    dimensions: { width: 240, height: 220, depth: 45, weight: 120, unit: 'cm' },
  },
  {
    title: 'Walnut Glass Coffee Table',
    slug: 'walnut-glass-coffee-table',
    sku: 'FOWZ-LIV-002',
    price: 46000,
    shortDescription: 'A low coffee table with a warm walnut finish and a practical glass top.',
    image: 'KVK04643.webp',
    gallery: ['KVK04643.webp', 'living-room1.webp'],
    categories: ['sofas-lounge-sets'],
    collections: ['living-room-collection'],
    materials: ['walnut-finish', 'glass-top', 'brass-hardware'],
    roomTypes: ['living-room'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-3 weeks',
    featured: false,
    dimensions: { width: 120, height: 42, depth: 65, weight: 32, unit: 'cm' },
  },
  {
    title: 'Two Door Wardrobe Cabinet',
    slug: 'two-door-wardrobe-cabinet',
    sku: 'FOWZ-BED-003',
    price: 135000,
    shortDescription: 'A bedroom wardrobe cabinet with hanging space, shelves, and a clean matte finish.',
    image: 'bed2.webp',
    gallery: ['bed2.webp', 'bed3.webp', 'KVK04635.webp'],
    categories: ['beds-bedroom-furniture', 'custom-finishing'],
    collections: ['bedroom-essentials', 'custom-made-furniture'],
    materials: ['mdf-board', 'matte-lacquer', 'brass-hardware'],
    roomTypes: ['bedroom', 'custom-built-in'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '3-5 weeks',
    featured: true,
    dimensions: { width: 180, height: 220, depth: 58, weight: 115, unit: 'cm' },
  },
  {
    title: 'Round Four Seater Dining Table',
    slug: 'round-four-seater-dining-table',
    sku: 'FOWZ-DIN-002',
    price: 96000,
    shortDescription: 'A compact round dining table for apartments, breakfast corners, and smaller dining rooms.',
    image: 'dinner-set2.webp',
    gallery: ['dinner-set2.webp', 'chair1.webp', 'dinner-set.webp'],
    categories: ['dining-sets'],
    collections: ['dining-room-sets'],
    materials: ['mahogany-wood', 'oak-finish'],
    roomTypes: ['dining-room', 'kitchen'],
    stockStatus: 'limited-stock',
    quantity: 2,
    leadTime: '1-2 weeks',
    featured: false,
    dimensions: { width: 120, height: 76, depth: 120, weight: 58, unit: 'cm' },
  },
  {
    title: 'Ergonomic Study Chair',
    slug: 'ergonomic-study-chair',
    sku: 'FOWZ-OFF-002',
    price: 42000,
    shortDescription: 'A supportive study and office chair with upholstered comfort for daily work.',
    image: 'office1.webp',
    gallery: ['office1.webp', 'chair.webp'],
    categories: ['office-furniture', 'chairs'],
    collections: ['work-from-home'],
    materials: ['leather-upholstery', 'walnut-finish'],
    roomTypes: ['office', 'bedroom'],
    stockStatus: 'in-stock',
    quantity: 5,
    leadTime: '3-7 days',
    featured: false,
    dimensions: { width: 62, height: 92, depth: 66, weight: 20, unit: 'cm' },
  },
  {
    title: 'Velvet Bedroom Bench',
    slug: 'velvet-bedroom-bench',
    sku: 'FOWZ-BED-004',
    price: 54000,
    shortDescription: 'An upholstered bedroom bench for the foot of the bed, dressing areas, or entryways.',
    image: 'chairpillows2.webp',
    gallery: ['chairpillows2.webp', 'bed1.webp'],
    categories: ['beds-bedroom-furniture', 'chairs'],
    collections: ['bedroom-essentials'],
    materials: ['velvet-fabric', 'oak-finish'],
    roomTypes: ['bedroom', 'entryway'],
    stockStatus: 'made-to-order',
    quantity: 0,
    leadTime: '2-3 weeks',
    featured: true,
    dimensions: { width: 135, height: 48, depth: 45, weight: 26, unit: 'cm' },
  },
] as const

type UploadThingToken = {
  apiKey: string
  appId: string
  ingestHost?: string
  regions?: string[]
}

type UploadedFile = {
  appUrl?: string
  fileHash?: string
  ufsUrl?: string
  url?: string
}

type UploadThingHelpers = {
  Micro: {
    runPromise: <T>(effect: unknown) => Promise<T>
  }
  shared: {
    generateKey: (
      file: { lastModified: number; name: string; size: number; type: string },
      appId: string,
    ) => unknown
  }
}

const makeID = () => randomBytes(12).toString('hex')
const now = () => new Date().toISOString()
const seedFilenames = media.map(([image]) => image)
const curl = process.platform === 'win32' ? 'curl.exe' : 'curl'

const findPnpmPackage = (prefix: string, packagePath: string[]) => {
  const pnpmDir = path.join(root, 'node_modules', '.pnpm')
  const match = fs.readdirSync(pnpmDir).find((entry) => entry.startsWith(prefix))

  if (!match) {
    throw new Error(`Could not find ${prefix} in ${pnpmDir}`)
  }

  return path.join(pnpmDir, match, 'node_modules', ...packagePath)
}

const loadUploadThingHelpers = async (): Promise<UploadThingHelpers> => {
  const effectMicro = path.join(findPnpmPackage('effect@', ['effect']), 'dist', 'esm', 'Micro.js')
  const uploadthingShared = path.join(
    findPnpmPackage('uploadthing@', ['@uploadthing', 'shared']),
    'dist',
    'index.js',
  )

  const [Micro, shared] = await Promise.all([
    import(pathToFileURL(effectMicro).href),
    import(pathToFileURL(uploadthingShared).href),
  ])

  return { Micro: Micro as UploadThingHelpers['Micro'], shared: shared as UploadThingHelpers['shared'] }
}

const loadUploadThingToken = (): UploadThingToken => {
  if (!process.env.UPLOADTHING_TOKEN) {
    throw new Error('UPLOADTHING_TOKEN is required so media seeds upload through UploadThing.')
  }

  return JSON.parse(Buffer.from(process.env.UPLOADTHING_TOKEN, 'base64url').toString()) as UploadThingToken
}

const signUploadURL = async ({
  filePath,
  filename,
  helpers,
  token,
}: {
  filePath: string
  filename: string
  helpers: UploadThingHelpers
  token: UploadThingToken
}) => {
  const stats = fs.statSync(filePath)
  const mimeType = 'image/webp'
  const key = await helpers.Micro.runPromise<string>(
    helpers.shared.generateKey(
      {
        lastModified: stats.mtimeMs,
        name: filename,
        size: stats.size,
        type: mimeType,
      },
      token.appId,
    ),
  )
  const region = token.regions?.[0] || 'sea1'
  const ingestHost = token.ingestHost || 'ingest.uploadthing.com'
  const url = new URL(`https://${region}.${ingestHost}/${key}`)

  url.searchParams.append('expires', String(Date.now() + 60 * 60 * 1000))
  for (const [param, value] of Object.entries({
    'x-ut-identifier': token.appId,
    'x-ut-file-name': filename,
    'x-ut-file-size': stats.size,
    'x-ut-file-type': mimeType,
    'x-ut-content-disposition': 'inline',
    'x-ut-acl': 'public-read',
  })) {
    url.searchParams.append(param, encodeURIComponent(value))
  }

  const signature = createHmac('sha256', token.apiKey).update(url.toString()).digest('hex')
  url.searchParams.append('signature', `hmac-sha256=${signature}`)

  return { key, mimeType, signedURL: url.href, size: stats.size }
}

const uploadToUploadThing = async ({
  filePath,
  filename,
  helpers,
  token,
}: {
  filePath: string
  filename: string
  helpers: UploadThingHelpers
  token: UploadThingToken
}) => {
  const { key, mimeType, signedURL, size } = await signUploadURL({ filePath, filename, helpers, token })
  const result = spawnSync(
    curl,
    [
      '-sS',
      '--fail-with-body',
      '--max-time',
      '240',
      '-X',
      'PUT',
      '-H',
      'Range: bytes=0-',
      '-H',
      'x-uploadthing-version: 7.3.0',
      '-F',
      `file=@${filePath};type=${mimeType}`,
      signedURL,
    ],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 },
  )

  if (result.status !== 0) {
    throw new Error(`UploadThing upload failed for ${filename}: ${result.stderr || result.stdout}`)
  }

  const uploaded = JSON.parse(result.stdout) as UploadedFile
  const url = uploaded.url || uploaded.ufsUrl || uploaded.appUrl

  if (!url) {
    throw new Error(`UploadThing upload for ${filename} did not return a URL.`)
  }

  return { fileHash: uploaded.fileHash, key, mimeType, size, url }
}

const deleteUploadThingKeys = (keys: string[], token: UploadThingToken) => {
  if (keys.length === 0) return

  const result = spawnSync(
    curl,
    [
      '-sS',
      '--fail-with-body',
      '--max-time',
      '60',
      '-X',
      'POST',
      'https://api.uploadthing.com/v6/deleteFiles',
      '-H',
      'Content-Type: application/json',
      '-H',
      'x-uploadthing-version: 7.3.0',
      '-H',
      'x-uploadthing-be-adapter: server-sdk',
      '-H',
      `x-uploadthing-api-key: ${token.apiKey}`,
      '--data',
      JSON.stringify({ fileKeys: keys }),
    ],
    { encoding: 'utf8', maxBuffer: 1024 * 1024 },
  )

  if (result.status !== 0) {
    console.warn(`Could not delete previous UploadThing seed files: ${result.stderr || result.stdout}`)
  }
}

const cleanupLocalSeedFiles = () => {
  if (!fs.existsSync(localMediaDir)) return

  fs.rmSync(localMediaDir, { recursive: true, force: true })
}

const run = async () => {
  const token = loadUploadThingToken()
  const helpers = await loadUploadThingHelpers()
  const client = new MongoClient(process.env.DATABASE_URL_NON_SRV || process.env.DATABASE_URL || '', {
    serverSelectionTimeoutMS: 60000,
  })
  await client.connect()
  const db = client.db()

  const previousMedia = await db
    .collection('media')
    .find({ _key: { $type: 'string' } })
    .project<{ _key: string }>({ _key: 1 })
    .toArray()
  deleteUploadThingKeys(
    previousMedia.map((doc) => doc._key).filter(Boolean),
    token,
  )

  await Promise.all([
    db.collection('media').deleteMany({}),
    db.collection('categories').deleteMany({}),
    db.collection('_categories_versions').deleteMany({}),
    db.collection('product-collections').deleteMany({}),
    db.collection('_product-collections_versions').deleteMany({}),
    db.collection('materials').deleteMany({}),
    db.collection('_materials_versions').deleteMany({}),
    db.collection('products').deleteMany({}),
    db.collection('_products_versions').deleteMany({}),
    db.collection('quote-requests').deleteMany({}),
    db.collection('payload-locked-documents').deleteMany({}),
    db.collection('payload-preferences').deleteMany({}),
  ])

  cleanupLocalSeedFiles()

  const mediaByFilename = new Map<string, string>()
  const mediaDocs = []
  for (const [image, alt] of media) {
    const filePath = path.join(imagesDir, image)
    const metadata = await sharp(filePath).metadata()
    const uploaded = await uploadToUploadThing({ filePath, filename: image, helpers, token })
    const id = new ObjectId()
    const idString = id.toHexString()

    mediaByFilename.set(image, idString)
    mediaDocs.push({
      _id: id,
      _key: uploaded.key,
      alt,
      createdAt: now(),
      filename: image,
      filesize: uploaded.size,
      focalX: 50,
      focalY: 50,
      height: metadata.height,
      mimeType: uploaded.mimeType,
      updatedAt: now(),
      url: uploaded.url,
      width: metadata.width,
      __v: 0,
    })
    console.log(`Uploaded media to UploadThing: ${image}`)
  }
  await db.collection('media').insertMany(mediaDocs)

  const payload = await getPayload({ config })
  const categoryBySlug = new Map<string, string>()
  for (const category of categories) {
    const doc = await payload.create({
      collection: 'categories',
      data: {
        ...category,
        image: mediaByFilename.get(category.image),
        seo: { title: category.title, description: category.description },
        _status: 'published',
      } as never,
      draft: false,
      overrideAccess: true,
    })
    categoryBySlug.set(category.slug, doc.id)
  }

  const collectionBySlug = new Map<string, string>()
  for (const productCollection of productCollections) {
    const doc = await payload.create({
      collection: 'product-collections',
      data: {
        ...productCollection,
        description: richText(productCollection.description),
        heroImage: mediaByFilename.get(productCollection.heroImage),
        seo: { title: productCollection.title, description: productCollection.description },
        _status: 'published',
      } as never,
      draft: false,
      overrideAccess: true,
    })
    collectionBySlug.set(productCollection.slug, doc.id)
  }

  const materialBySlug = new Map<string, string>()
  for (const [title, slug, type, description, swatchColor, featured] of materials) {
    const doc = await payload.create({
      collection: 'materials',
      data: {
        careInstructions: richText('Wipe with a soft dry cloth. Avoid harsh chemicals and prolonged direct sunlight.'),
        description,
        featured,
        seo: { title, description },
        slug,
        swatchColor,
        title,
        type,
        _status: 'published',
      } as never,
      draft: false,
      overrideAccess: true,
    })
    materialBySlug.set(slug, doc.id)
  }

  const productBySlug = new Map<string, string>()
  for (const product of products) {
    const {
      categories: productCategories,
      collections: productCollections,
      gallery,
      image,
      materials: productMaterials,
      ...productData
    } = product

    const doc = await payload.create({
      collection: 'products',
      data: {
        ...productData,
        categories: productCategories.map((slug) => categoryBySlug.get(slug)).filter(Boolean),
        collections: productCollections.map((slug) => collectionBySlug.get(slug)).filter(Boolean),
        description: richText(
          `${product.shortDescription} Built for everyday furniture use with reliable materials and a finish selected for the space.`,
        ),
        featuredImage: mediaByFilename.get(image),
        gallery: gallery.map((galleryImage) => mediaByFilename.get(galleryImage)).filter(Boolean),
        materials: productMaterials.map((slug) => materialBySlug.get(slug)).filter(Boolean),
        seo: { title: product.title, description: product.shortDescription },
        variants: [
          {
            color: 'Walnut',
            finish: materialBySlug.get('walnut-finish'),
            image: mediaByFilename.get(image),
            name: 'Standard finish',
            priceAdjustment: 0,
            sku: `${product.sku}-STD`,
          },
          {
            color: 'Custom',
            finish: materialBySlug.get('matte-lacquer'),
            image: mediaByFilename.get(image),
            name: 'Custom finish',
            priceAdjustment: 12000,
            sku: `${product.sku}-CUS`,
          },
        ],
        _status: 'published',
      } as never,
      draft: false,
      overrideAccess: true,
    })
    productBySlug.set(product.slug, doc.id)
  }

  await payload.create({
    collection: 'quote-requests',
    data: {
      budget: 150000,
      customerName: 'Demo Customer',
      deliveryLocation: {
        address: 'Sample delivery address',
        city: 'Nairobi',
        country: 'Kenya',
      },
      email: 'demo@example.com',
      internalNotes: 'Demo record seeded for admin preview. Delete when no longer needed.',
      items: [
        {
          customizationNotes: 'Interested in a darker walnut finish.',
          product: productBySlug.get('six-seater-dining-set'),
          productName: 'Six Seater Dining Set',
          quantity: 1,
        },
      ],
      message: 'Demo quote request for testing the sales workflow.',
      phone: '+254700000000',
      status: 'new',
      timeline: 'flexible',
    } as never,
    overrideAccess: true,
  })

  for (const collection of ['media', 'categories', 'product-collections', 'materials', 'products', 'quote-requests']) {
    const count = await db.collection(collection).countDocuments()
    console.log(`${collection}: ${count}`)
  }

  await payload.destroy()
  await client.close()
  process.exit(0)
}

await run()
