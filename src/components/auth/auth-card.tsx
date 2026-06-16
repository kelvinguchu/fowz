import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { Label } from '@/components/ui/label'

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: Readonly<{
  title: string
  subtitle?: string
  children: React.ReactNode
  footer?: React.ReactNode
}>) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted px-[3%] pt-28 pb-16">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Link href="/" aria-label="Fowz Furniture & Finishing — home">
            <Image src="/logo.png" alt="Fowz Furniture & Finishing" width={512} height={230} className="h-12 w-auto" />
          </Link>
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h1 className="font-heading text-2xl font-medium tracking-tight text-foreground">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>

        {footer && <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>}
      </div>
    </div>
  )
}

export function AuthField({
  label,
  htmlFor,
  children,
  hint,
}: Readonly<{ label: string; htmlFor: string; children: React.ReactNode; hint?: string }>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function AuthError({ children }: Readonly<{ children?: React.ReactNode }>) {
  if (!children) return null
  return (
    <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{children}</p>
  )
}
