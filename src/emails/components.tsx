import * as React from 'react'
import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components'

export const LOGO_URL =
  'https://res.cloudinary.com/dtwyxgcb2/image/upload/v1781571211/logo_mhws1c.png'

// Cloudinary recolors the logo to solid white so it reads on the dark header band
// (email clients can't apply CSS filters).
export const LOGO_WHITE_URL =
  'https://res.cloudinary.com/dtwyxgcb2/image/upload/e_colorize:100,co_white/v1781571211/logo_mhws1c.png'

export const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://fowzfurniture.com'

export const brand = {
  espresso: '#3a2a1b',
  walnut: '#59432c',
  cream: '#faf6f0',
  sand: '#f1e8da',
  border: '#e6d9c6',
  text: '#2b2017',
  muted: '#6f5e4a',
  white: '#ffffff',
}

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const footerText: React.CSSProperties = {
  fontSize: '12px',
  lineHeight: '1.5',
  color: brand.muted,
  margin: '0 0 2px',
}

export function EmailLayout({
  preview,
  children,
}: Readonly<{ preview: string; children: React.ReactNode }>) {
  return (
    <Html lang="en">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          {`@media only screen and (max-width:480px){
            .fowz-header{ padding:20px !important; }
            .fowz-body{ padding:24px 18px !important; }
            .fowz-h1{ font-size:20px !important; }
            .fowz-btn{ display:block !important; width:100% !important; box-sizing:border-box; text-align:center !important; }
          }`}
        </style>
      </Head>
      <Preview>{preview}</Preview>
      {/* Fluid container (max 480px) keeps it readable on phones */}
      <Body style={{ backgroundColor: brand.cream, margin: 0, padding: '24px 12px', fontFamily: FONT_STACK }}>
        <Container style={{ maxWidth: '480px', margin: '0 auto', width: '100%' }}>
          {/* Single card: brand header band + white body */}
          <Section
            style={{
              backgroundColor: brand.white,
              borderRadius: '16px',
              border: `1px solid ${brand.border}`,
              overflow: 'hidden',
            }}
          >
            <Section
              className="fowz-header"
              style={{ backgroundColor: brand.espresso, padding: '26px', textAlign: 'center' }}
            >
              <Img
                src={LOGO_WHITE_URL}
                alt="Fowz Furniture & Finishing"
                height="46"
                style={{ height: '46px', width: 'auto', margin: '0 auto', display: 'block' }}
              />
            </Section>

            <Section className="fowz-body" style={{ padding: '32px 28px' }}>
              {children}
            </Section>
          </Section>

          <Section style={{ padding: '18px 8px', textAlign: 'center' }}>
            <Text style={footerText}>Handcrafted furniture &amp; bespoke finishing · Nairobi, Kenya</Text>
            <Text style={footerText}>
              <Link href={SITE_URL} style={{ color: brand.walnut, textDecoration: 'none' }}>
                fowzfurniture.com
              </Link>
            </Text>
            <Text style={{ ...footerText, marginTop: '10px', color: '#a8987f' }}>
              © {new Date().getFullYear()} Fowz Furniture &amp; Finishing
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export function EmailHeading({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Text
      className="fowz-h1"
      style={{ fontSize: '22px', lineHeight: '1.3', fontWeight: 700, color: brand.espresso, margin: '0 0 12px' }}
    >
      {children}
    </Text>
  )
}

export function EmailText({
  children,
  style,
}: Readonly<{ children: React.ReactNode; style?: React.CSSProperties }>) {
  return (
    <Text style={{ fontSize: '15px', lineHeight: '1.6', color: brand.muted, margin: '0 0 16px', ...style }}>
      {children}
    </Text>
  )
}

export function EmailButton({ href, children }: Readonly<{ href: string; children: React.ReactNode }>) {
  return (
    <Section style={{ padding: '8px 0 4px' }}>
      <Button
        href={href}
        className="fowz-btn"
        style={{
          backgroundColor: brand.espresso,
          color: brand.cream,
          fontSize: '15px',
          fontWeight: 600,
          textDecoration: 'none',
          padding: '13px 26px',
          borderRadius: '10px',
          display: 'inline-block',
        }}
      >
        {children}
      </Button>
    </Section>
  )
}

export function EmailDivider() {
  return <Hr style={{ borderColor: brand.border, margin: '24px 0' }} />
}

export function EmailFallbackLink({ href }: Readonly<{ href: string }>) {
  return (
    <>
      <EmailText style={{ fontSize: '13px', marginBottom: '6px' }}>
        Or paste this link into your browser:
      </EmailText>
      <Link href={href} style={{ fontSize: '13px', color: brand.walnut, wordBreak: 'break-all' }}>
        {href}
      </Link>
    </>
  )
}
