import type { Access, FieldAccess, PayloadRequest } from 'payload'

type Role = 'admin' | 'editor' | 'customer'

type UserWithRoles = {
  id?: number | string
  roles?: Role[]
}

const hasRole = (user: unknown, roles: Role[]) => {
  const userRoles = (user as UserWithRoles | null)?.roles

  return Array.isArray(userRoles) && userRoles.some((role) => roles.includes(role))
}

export const anyone: Access = () => true

export const admins: Access = ({ req: { user } }) => hasRole(user, ['admin'])

export const adminsOrEditors: Access = ({ req: { user } }) => hasRole(user, ['admin', 'editor'])

export const adminsOrEditorsAdmin = ({ req: { user } }: { req: PayloadRequest }) =>
  hasRole(user, ['admin', 'editor'])

export const adminsOrSelf: Access = ({ req: { user }, id }) => {
  if (hasRole(user, ['admin'])) return true

  return Boolean(user && String((user as UserWithRoles).id) === String(id))
}

export const adminsOrEditorsOrPublished: Access = ({ req: { user } }) => {
  if (hasRole(user, ['admin', 'editor'])) return true

  return {
    _status: {
      equals: 'published',
    },
  }
}

export const adminsFieldAccess: FieldAccess = ({ req: { user } }) => hasRole(user, ['admin'])

export const adminsOrEditorsFieldAccess: FieldAccess = ({ req: { user } }) =>
  hasRole(user, ['admin', 'editor'])
