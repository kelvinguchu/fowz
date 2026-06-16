import * as React from 'react'

import { EmailButton, EmailHeading, EmailLayout, EmailText, SITE_URL } from './components'

export function PasswordChangedEmail({ name }: Readonly<{ name?: string | null }>) {
  return (
    <EmailLayout preview="Your Fowz Furniture password was changed">
      <EmailHeading>Your password was changed</EmailHeading>
      <EmailText>
        {name ? `Hi ${name}, ` : ''}this is a confirmation that the password for your Fowz Furniture
        &amp; Finishing account was just changed.
      </EmailText>
      <EmailText style={{ marginBottom: '20px' }}>
        If this was you, no action is needed. If you didn&apos;t make this change, please reset your
        password right away and contact us.
      </EmailText>
      <EmailButton href={`${SITE_URL}/contact`}>Contact us</EmailButton>
    </EmailLayout>
  )
}

export default PasswordChangedEmail
