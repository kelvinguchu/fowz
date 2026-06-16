import React from 'react'
import { Sora } from 'next/font/google'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AuthProvider } from '@/lib/auth-context'
import { SITE_NAME, SITE_URL, generatedOgMetadata } from '@/lib/og'
import './styles.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

const description =
  'Fowz Furniture & Finishing — handcrafted furniture and bespoke finishing that bring warmth and character to every space.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description,
  ...generatedOgMetadata({
    title: SITE_NAME,
    description,
    imageTitle: 'Furniture that roots your space in warmth',
  }),
}

export default async function RootLayout(props: Readonly<{ children: React.ReactNode }>) {
  const { children } = props

  return (
    <html lang="en" className={sora.variable}>
      <body className="min-h-screen bg-background text-foreground">
        <AuthProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
