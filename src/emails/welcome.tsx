import * as React from 'react'

import { EmailButton, EmailHeading, EmailLayout, EmailText, SITE_URL } from './components'

export function WelcomeEmail({ name }: Readonly<{ name?: string | null }>) {
  return (
    <EmailLayout preview="Your Fowz Furniture account is ready">
      <EmailHeading>You&apos;re all set{name ? `, ${name}` : ''}</EmailHeading>
      <EmailText>
        Your email is confirmed and your Fowz Furniture &amp; Finishing account is ready. Explore our
        collections and request a tailored quote whenever you&apos;re ready.
      </EmailText>
      <EmailButton href={`${SITE_URL}/collections`}>Explore collections</EmailButton>
      <EmailText style={{ fontSize: '13px', marginTop: '16px', marginBottom: 0 }}>
        Have something custom in mind? Just reply to this email or request a quote on our site.
      </EmailText>
    </EmailLayout>
  )
}

export default WelcomeEmail
