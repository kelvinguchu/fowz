import * as React from 'react'

const GUTTER = 'w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28'

const PROSE = [
  'max-w-3xl leading-relaxed text-muted-foreground',
  '[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-foreground sm:[&_h2]:text-2xl',
  '[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-heading [&_h3]:text-base [&_h3]:font-medium [&_h3]:text-foreground',
  '[&_p]:mb-4',
  '[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1.5',
  '[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2',
  '[&_strong]:font-medium [&_strong]:text-foreground',
].join(' ')

export function LegalLayout({
  title,
  updated,
  children,
}: Readonly<{ title: string; updated: string; children: React.ReactNode }>) {
  return (
    <div className="bg-background">
      <div className={`${GUTTER} pt-28 pb-16`}>
        <div className="flex items-center gap-3 text-secondary">
          <span className="h-px w-10 bg-secondary/50" />
          <span className="text-xs font-medium tracking-[0.28em] uppercase">Legal</span>
        </div>
        <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {updated}</p>

        <div className={`mt-8 ${PROSE}`}>{children}</div>
      </div>
    </div>
  )
}
