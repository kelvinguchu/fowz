import { cookies as getCookies, headers as getHeaders } from 'next/headers'
import { redirect } from 'next/navigation'
import { FiCheckCircle, FiClock } from 'react-icons/fi'

import { getPayloadClient } from '@/lib/payload'
import { getCurrentUser } from '@/lib/current-user'
import { authDebug, summarizeCookieHeader } from '@/lib/auth-debug'
import { generatedOgMetadata } from '@/lib/og'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { QuoteRequest } from '@/payload-types'
import { SignOutButton } from '@/components/account/sign-out-button'
import { ChangePasswordForm } from '@/components/account/change-password-form'

export const metadata = {
  title: 'Your account — Fowz Furniture & Finishing',
  ...generatedOgMetadata({
    title: 'Your account — Fowz Furniture & Finishing',
    imageTitle: 'Your account',
    eyebrow: 'Account',
  }),
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

const STATUS_LABELS: Record<QuoteRequest['status'], string> = {
  new: 'New',
  contacted: 'Contacted',
  quoted: 'Quoted',
  approved: 'Approved',
  rejected: 'Declined',
  closed: 'Closed',
}

function quoteItemsSummary(items: QuoteRequest['items']): string {
  if (!items || items.length === 0) return 'Custom request'
  return items
    .map((item) => {
      const name =
        item.productName ?? (typeof item.product === 'object' ? item.product?.title : null)
      return name ? `${name} ×${item.quantity}` : `Item ×${item.quantity}`
    })
    .join(', ')
}

function Card({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-heading text-lg font-medium text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function InfoRow({ label, value }: Readonly<{ label: string; value?: string | null }>) {
  return (
    <div className="flex justify-between gap-4 border-b border-border py-2.5 last:border-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground">{value || '—'}</dd>
    </div>
  )
}

export default async function AccountPage() {
  const headers = await getHeaders()
  const cookieStore = await getCookies()

  authDebug('account-page', 'request-start', {
    cookieHeader: summarizeCookieHeader(headers.get('cookie')),
    cookieStoreNames: cookieStore.getAll().map((cookie) => cookie.name),
    origin: headers.get('origin'),
    referer: headers.get('referer'),
    secFetchSite: headers.get('sec-fetch-site'),
    secFetchMode: headers.get('sec-fetch-mode'),
    nextUrl: headers.get('next-url'),
    rsc: headers.get('rsc'),
  })

  const user = await getCurrentUser()

  authDebug('account-page', 'auth-result', {
    hasUser: Boolean(user),
    userId: user?.id,
    email: user?.email,
    verified: user?._verified,
  })

  if (!user) {
    authDebug('account-page', 'redirect-login', {
      reason: 'missing-user',
      target: '/login?redirect=/account',
    })
    redirect('/login?redirect=/account')
  }

  const payload = await getPayloadClient()

  // Scoped to the signed-in user's own id (read access is otherwise staff-only).
  const { docs: quotes } = await payload.find({
    collection: 'quote-requests',
    where: { customerAccount: { equals: user.id } },
    sort: '-createdAt',
    depth: 1,
    limit: 20,
    overrideAccess: true,
  })

  const addresses = user.addresses ?? []

  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-14`}>
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-secondary">
              <span className="h-px w-10 bg-secondary/50" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">Your account</span>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Hi{user.name ? `, ${user.name}` : ''}
            </h1>
          </div>
          <SignOutButton />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Profile */}
          <Card title="Profile">
            <dl>
              <InfoRow label="Name" value={user.name} />
              <InfoRow label="Email" value={user.email} />
              <InfoRow label="Phone" value={user.phone} />
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-sm text-muted-foreground">Email status</dt>
                <dd
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium',
                    user._verified ? 'text-secondary' : 'text-muted-foreground',
                  )}
                >
                  {user._verified ? <FiCheckCircle className="size-4" /> : <FiClock className="size-4" />}
                  {user._verified ? 'Verified' : 'Unverified'}
                </dd>
              </div>
            </dl>
          </Card>

          {/* Addresses */}
          <Card title="Saved addresses">
            {addresses.length > 0 ? (
              <ul className="space-y-3">
                {addresses.map((addr) => (
                  <li key={addr.id} className="rounded-xl border border-border p-4">
                    {addr.label && (
                      <p className="text-xs font-medium tracking-wide text-secondary uppercase">
                        {addr.label}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-foreground">{addr.address}</p>
                    <p className="text-sm text-muted-foreground">
                      {[addr.city, addr.country].filter(Boolean).join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No saved addresses yet. Add one from the admin or when requesting a quote.
              </p>
            )}
          </Card>

          {/* Quote requests */}
          <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="font-heading text-lg font-medium text-foreground">Your quote requests</h2>
            {quotes.length > 0 ? (
              <ul className="mt-4 divide-y divide-border">
                {quotes.map((quote) => (
                  <li
                    key={quote.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {quoteItemsSummary(quote.items)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(quote.createdAt).toLocaleDateString('en-KE', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                        {typeof quote.budget === 'number' ? ` · Budget ${formatPrice(quote.budget)}` : ''}
                      </p>
                    </div>
                    <span className="inline-flex w-fit shrink-0 rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
                      {STATUS_LABELS[quote.status]}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                You haven&apos;t made any quote requests yet.
              </p>
            )}
          </section>

          {/* Security */}
          <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="font-heading text-lg font-medium text-foreground">Security</h2>
            <p className="mt-1 text-sm text-muted-foreground">Change your account password.</p>
            <div className="mt-5 max-w-xl">
              <ChangePasswordForm />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
