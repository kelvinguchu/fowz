import type { Endpoint, PayloadRequest } from 'payload'
import { APIError } from 'payload'

type Role = 'admin' | 'editor' | 'customer'

type UserDocument = {
  _verified?: boolean
  email?: string
  id?: number | string
  name?: string
  phone?: string
  roles?: Role[]
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const getBody = async (req: PayloadRequest) => {
  if (typeof req.json !== 'function') {
    throw new APIError('JSON request body is required.', 400)
  }

  try {
    return (await req.json()) as Record<string, unknown>
  } catch {
    throw new APIError('Invalid JSON request body.', 400)
  }
}

const getString = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

const normalizeEmail = (value: unknown) => getString(value).toLowerCase()

const requireEmail = (value: unknown) => {
  const email = normalizeEmail(value)

  if (!email || !emailPattern.test(email)) {
    throw new APIError('A valid email address is required.', 400)
  }

  return email
}

const requirePassword = (value: unknown, fieldName = 'password') => {
  const password = getString(value)

  if (password.length < 8) {
    throw new APIError(`${fieldName} must be at least 8 characters.`, 400)
  }

  return password
}

const requireCurrentPassword = (value: unknown) => {
  const password = getString(value)

  if (!password) {
    throw new APIError('currentPassword is required.', 400)
  }

  return password
}

const serializeUser = (user: UserDocument) => ({
  id: user.id,
  email: user.email,
  name: user.name ?? null,
  phone: user.phone ?? null,
  roles: user.roles ?? (['customer'] as Role[]),
  verified: user._verified === true,
})

const isAdmin = (user: unknown) => {
  const roles = (user as UserDocument | null)?.roles

  return Array.isArray(roles) && roles.includes('admin')
}

export const userEndpoints: Endpoint[] = [
  {
    path: '/register',
    method: 'post',
    handler: async (req) => {
      const body = await getBody(req)
      const email = requireEmail(body.email)
      const password = requirePassword(body.password)
      const name = getString(body.name)
      const phone = getString(body.phone)

      const existingUser = await req.payload.find({
        collection: 'users',
        depth: 0,
        limit: 1,
        overrideAccess: true,
        pagination: false,
        req,
        where: {
          email: {
            equals: email,
          },
        },
      })

      if (existingUser.docs.length > 0) {
        throw new APIError('A user with this email already exists.', 409)
      }

      const user = (await req.payload.create({
        collection: 'users',
        context: {
          customerRegistration: true,
        },
        data: {
          email,
          password,
          ...(name ? { name } : {}),
          ...(phone ? { phone } : {}),
          roles: ['customer'],
        },
        depth: 0,
        disableVerificationEmail: !process.env.RESEND_API_KEY,
        overrideAccess: true,
        req,
      })) as unknown as UserDocument

      return Response.json(
        {
          message: process.env.RESEND_API_KEY
            ? 'User created. Verification email sent.'
            : 'User created. Email verification is pending because Resend is not configured.',
          user: serializeUser(user),
        },
        { status: 201 },
      )
    },
  },
  {
    path: '/change-password',
    method: 'post',
    handler: async (req) => {
      const user = req.user as UserDocument | null

      if (!user?.id || !user.email) {
        throw new APIError('Unauthorized', 401)
      }

      const body = await getBody(req)
      const currentPassword = requireCurrentPassword(body.currentPassword)
      const newPassword = requirePassword(body.newPassword, 'newPassword')

      if (currentPassword === newPassword) {
        throw new APIError('newPassword must be different from currentPassword.', 400)
      }

      await req.payload.login({
        collection: 'users',
        data: {
          email: user.email,
          password: currentPassword,
        },
        depth: 0,
        overrideAccess: true,
        req,
      })

      await req.payload.update({
        collection: 'users',
        context: {
          passwordChange: true,
        },
        data: {
          password: newPassword,
        },
        id: user.id,
        overrideAccess: true,
        req,
      })

      return Response.json({ message: 'Password changed.' })
    },
  },
  {
    path: '/admin-create',
    method: 'post',
    handler: async (req) => {
      if (!isAdmin(req.user)) {
        throw new APIError('Unauthorized', 401)
      }

      const body = await getBody(req)
      const email = requireEmail(body.email)
      const password = requirePassword(body.password)
      const name = getString(body.name)
      const phone = getString(body.phone)
      const roles: Role[] = Array.isArray(body.roles)
        ? body.roles.filter((role): role is 'admin' | 'editor' | 'customer' =>
            ['admin', 'editor', 'customer'].includes(String(role)),
          )
        : ['customer']

      const user = (await req.payload.create({
        collection: 'users',
        data: {
          email,
          password,
          ...(name ? { name } : {}),
          ...(phone ? { phone } : {}),
          roles: roles.length > 0 ? roles : ['customer'],
          _verified: true,
        },
        depth: 0,
        disableVerificationEmail: true,
        overrideAccess: true,
        req,
      })) as unknown as UserDocument

      return Response.json({ user: serializeUser(user) }, { status: 201 })
    },
  },
]
