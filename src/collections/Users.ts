import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import { createElement } from 'react'
import { render } from '@react-email/render'

import { admins, adminsFieldAccess, adminsOrEditorsAdmin, adminsOrSelf } from '@/access/roles'
import { authDebug, redactToken, summarizeCookieHeader } from '@/lib/auth-debug'
import { userEndpoints } from '@/endpoints/users'
import { SITE_URL } from '@/emails/components'
import { ResetPasswordEmail } from '@/emails/reset-password'
import { VerifyEmail } from '@/emails/verify-email'

const enforceCustomerRegistrationRole: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.context?.customerRegistration) {
    return {
      ...data,
      roles: ['customer'],
    }
  }

  return data
}

const requestAuthSnapshot = (req: { headers: Headers }) => ({
  authorization: req.headers.get('authorization') ? 'present' : 'missing',
  cookieHeader: summarizeCookieHeader(req.headers.get('cookie')),
  origin: req.headers.get('origin'),
  referer: req.headers.get('referer'),
  secFetchSite: req.headers.get('sec-fetch-site'),
  secFetchMode: req.headers.get('sec-fetch-mode'),
})

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: adminsOrEditorsAdmin,
    create: admins,
    read: adminsOrSelf,
    update: adminsOrSelf,
    delete: admins,
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'roles', 'phone', 'updatedAt'],
    group: 'Users',
  },
  auth: {
    tokenExpiration: 7200,
    maxLoginAttempts: 5,
    lockTime: 600000,
    verify: {
      generateEmailSubject: () => 'Verify your email · Fowz Furniture & Finishing',
      generateEmailHTML: ({ token, user }) =>
        render(
          createElement(VerifyEmail, {
            name: (user as { name?: string | null })?.name,
            verifyUrl: `${SITE_URL}/verify-email?token=${token}`,
          }),
        ),
    },
    forgotPassword: {
      expiration: 60 * 60 * 1000,
      generateEmailSubject: () => 'Reset your password · Fowz Furniture & Finishing',
      generateEmailHTML: (args) =>
        render(
          createElement(ResetPasswordEmail, {
            name: (args?.user as { name?: string | null })?.name,
            resetUrl: `${SITE_URL}/reset-password?token=${args?.token}`,
          }),
        ),
    },
  },
  endpoints: userEndpoints,
  hooks: {
    beforeChange: [enforceCustomerRegistrationRole],
    afterLogin: [
      ({ req, token, user }) => {
        authDebug('payload-users', 'after-login', {
          ...requestAuthSnapshot(req),
          token: redactToken(token),
          userId: user.id,
          email: (user as { email?: string }).email,
          verified: (user as { _verified?: boolean })._verified,
          sessionCount: Array.isArray((user as { sessions?: unknown[] }).sessions)
            ? (user as { sessions?: unknown[] }).sessions?.length
            : null,
        })

        return user
      },
    ],
    afterMe: [
      ({ req, response }) => {
        const responseUser =
          response && typeof response === 'object' && 'user' in response
            ? (response as { user?: { id?: string; email?: string; _verified?: boolean } }).user
            : null

        authDebug('payload-users', 'after-me', {
          ...requestAuthSnapshot(req),
          hasUser: Boolean(responseUser),
          userId: responseUser?.id,
          email: responseUser?.email,
          verified: responseUser?._verified,
        })

        return response
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['customer'],
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Customer', value: 'customer' },
      ],
      access: {
        create: adminsFieldAccess,
        update: adminsFieldAccess,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'addresses',
      type: 'array',
      labels: {
        singular: 'Address',
        plural: 'Addresses',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          admin: {
            placeholder: 'Home, Office, Site, etc.',
          },
        },
        {
          name: 'address',
          type: 'textarea',
          required: true,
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
    {
      name: 'quoteRequests',
      type: 'join',
      collection: 'quote-requests',
      on: 'customerAccount',
      admin: {
        allowCreate: false,
        defaultColumns: ['customerName', 'phone', 'status', 'createdAt'],
      },
    },
  ],
}
