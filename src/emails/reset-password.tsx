import * as React from 'react'

import {
  EmailButton,
  EmailDivider,
  EmailFallbackLink,
  EmailHeading,
  EmailLayout,
  EmailText,
} from './components'

export function ResetPasswordEmail({
  name,
  resetUrl,
}: Readonly<{ name?: string | null; resetUrl: string }>) {
  return (
    <EmailLayout preview="Reset your Fowz Furniture password">
      <EmailHeading>Reset your password</EmailHeading>
      <EmailText>
        {name ? `Hi ${name}, ` : ''}we received a request to reset the password for your Fowz
        Furniture &amp; Finishing account. Click below to choose a new one.
      </EmailText>
      <EmailButton href={resetUrl}>Reset password</EmailButton>
      <EmailText style={{ fontSize: '13px', marginTop: '14px' }}>
        This link expires in 1 hour for your security.
      </EmailText>
      <EmailDivider />
      <EmailFallbackLink href={resetUrl} />
      <EmailText style={{ fontSize: '13px', marginTop: '16px', marginBottom: 0 }}>
        Didn&apos;t request this? You can safely ignore this email — your password won&apos;t change.
      </EmailText>
    </EmailLayout>
  )
}

export default ResetPasswordEmail
