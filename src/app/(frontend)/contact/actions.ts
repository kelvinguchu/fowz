'use server'

import { getPayloadClient } from '@/lib/payload'
import { getCurrentUser } from '@/lib/current-user'

type Timeline = 'asap' | 'this-month' | 'one-to-three-months' | 'flexible'
const TIMELINES = new Set<Timeline>(['asap', 'this-month', 'one-to-three-months', 'flexible'])

export type QuoteFormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'customerName' | 'phone' | 'message', string>>
}

function str(formData: FormData, key: string): string {
  const value = formData.get(key)

  return typeof value === 'string' ? value.trim() : ''
}

export async function submitQuoteRequest(
  _prevState: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  const customerName = str(formData, 'customerName')
  const phone = str(formData, 'phone')
  const email = str(formData, 'email')
  const message = str(formData, 'message')
  const productId = str(formData, 'productId')
  const productName = str(formData, 'productName')
  const quantity = Number(formData.get('quantity') ?? '1') || 1
  const budgetRaw = str(formData, 'budget')
  const budget = budgetRaw ? Number(budgetRaw) : undefined
  const timelineRaw = str(formData, 'timeline')
  const timeline = TIMELINES.has(timelineRaw as Timeline) ? (timelineRaw as Timeline) : undefined
  const city = str(formData, 'city')
  const address = str(formData, 'address')

  const errors: QuoteFormState['errors'] = {}
  if (!customerName) errors.customerName = 'Please enter your name.'
  if (!phone) errors.phone = 'Please enter your phone number.'
  if (!message) errors.message = 'Please tell us what you need.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', errors }
  }

  try {
    const payload = await getPayloadClient()
    // Link the request to the account when the submitter is signed in.
    const user = await getCurrentUser()

    await payload.create({
      collection: 'quote-requests',
      // Anonymous: enforce the public `anyone` create policy. Signed in: trust the
      // server to attach `customerAccount` (an otherwise staff-only field).
      overrideAccess: Boolean(user),
      data: {
        status: 'new',
        customerAccount: user?.id,
        customerName,
        phone,
        email: email || undefined,
        message,
        budget: budget !== undefined && !Number.isNaN(budget) ? budget : undefined,
        timeline,
        deliveryLocation: {
          address: address || undefined,
          city: city || undefined,
          country: 'Kenya',
        },
        items: [
          {
            product: productId || undefined,
            productName: productName || undefined,
            quantity,
          },
        ],
      },
    })

    return {
      status: 'success',
      message: "Thanks! We've received your request and will be in touch shortly.",
    }
  } catch {
    return {
      status: 'error',
      message: 'Something went wrong sending your request. Please try again or call us.',
    }
  }
}
