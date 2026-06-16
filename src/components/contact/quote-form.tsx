'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi'

import { submitQuoteRequest, type QuoteFormState } from '@/app/(frontend)/contact/actions'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const INITIAL: QuoteFormState = { status: 'idle' }

const TIMELINES = [
  { value: 'asap', label: 'ASAP' },
  { value: 'this-month', label: 'This month' },
  { value: 'one-to-three-months', label: '1–3 months' },
  { value: 'flexible', label: 'Flexible' },
]

type FieldProps = {
  label: string
  htmlFor?: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

function Field({ label, htmlFor, required, error, children }: Readonly<FieldProps>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

export function QuoteForm({
  product,
}: Readonly<{ product: { id: string; title: string } | null }>) {
  const [state, formAction, pending] = useActionState(submitQuoteRequest, INITIAL)

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <FiCheckCircle className="size-12 text-secondary" />
        <h2 className="mt-5 font-heading text-2xl font-medium text-foreground">Request received</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">{state.message}</p>
        <Button
          render={<Link href="/products" />}
          nativeButton={false}
          variant="outline"
          size="lg"
          className="mt-6 h-11 rounded-xl"
        >
          Continue browsing
        </Button>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.status === 'error' && !state.errors && state.message && (
        <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      {product ? (
        <div className="rounded-xl border border-border bg-muted/60 p-4">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">
            Requesting a quote for
          </p>
          <p className="mt-1 font-medium text-foreground">{product.title}</p>
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="productName" value={product.title} />
        </div>
      ) : (
        <Field label="What are you interested in?" htmlFor="productName">
          <Input
            id="productName"
            name="productName"
            placeholder="e.g. Custom 3-seater sofa, fitted wardrobe…"
            className="h-10"
          />
        </Field>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="customerName" required error={state.errors?.customerName}>
          <Input
            id="customerName"
            name="customerName"
            className="h-10"
            aria-invalid={Boolean(state.errors?.customerName)}
          />
        </Field>
        <Field label="Phone" htmlFor="phone" required error={state.errors?.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            className="h-10"
            aria-invalid={Boolean(state.errors?.phone)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" className="h-10" />
        </Field>
        <Field label="City" htmlFor="city">
          <Input id="city" name="city" placeholder="Nairobi" className="h-10" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Quantity" htmlFor="quantity">
          <Input id="quantity" name="quantity" type="number" min={1} defaultValue={1} className="h-10" />
        </Field>
        <Field label="Budget (KES)" htmlFor="budget">
          <Input id="budget" name="budget" type="number" min={0} placeholder="Optional" className="h-10" />
        </Field>
      </div>

      <Field label="Timeline">
        <div className="flex flex-wrap gap-2">
          {TIMELINES.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input type="radio" name="timeline" value={option.value} className="peer sr-only" />
              <span className="block rounded-xl border border-border px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </Field>

      <Field label="Message" htmlFor="message" required error={state.errors?.message}>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your space, dimensions, preferred finishes…"
          aria-invalid={Boolean(state.errors?.message)}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className={cn('h-12 rounded-xl px-6 text-base', pending && 'opacity-80')}
      >
        {pending ? 'Sending…' : 'Send request'}
        {!pending && <FiArrowUpRight className="size-5" />}
      </Button>
    </form>
  )
}
