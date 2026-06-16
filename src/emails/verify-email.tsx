import * as React from 'react'

import {
  EmailButton,
  EmailDivider,
  EmailFallbackLink,
  EmailHeading,
  EmailLayout,
  EmailText,
} from './components'

export function VerifyEmail({
  name,
  verifyUrl,
}: Readonly<{ name?: string | null; verifyUrl: string }>) {
  return (
    <EmailLayout preview="Confirm your email to activate your Fowz account">
      <EmailHeading>Welcome to Fowz{name ? `, ${name}` : ''}</EmailHeading>
      <EmailText>
        Thanks for creating an account with Fowz Furniture &amp; Finishing. Confirm your email
        address to activate your account and start requesting quotes.
      </EmailText>
      <EmailButton href={verifyUrl}>Verify my email</EmailButton>
      <EmailDivider />
      <EmailFallbackLink href={verifyUrl} />
      <EmailText style={{ fontSize: '13px', marginTop: '16px', marginBottom: 0 }}>
        If you didn&apos;t create this account, you can safely ignore this email.
      </EmailText>
    </EmailLayout>
  )
}

export default VerifyEmail
