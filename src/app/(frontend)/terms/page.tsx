import { LegalLayout } from '@/components/legal/legal-layout'
import { generatedOgMetadata } from '@/lib/og'

const description = 'The terms that govern your use of the Fowz Furniture & Finishing website.'

export const metadata = {
  title: 'Terms of Service — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'Terms of Service — Fowz Furniture & Finishing',
    description,
    imageTitle: 'Terms of Service',
    eyebrow: 'Legal',
  }),
}

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="16 June 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of the Fowz Furniture
        &amp; Finishing (&quot;Fowz&quot;, &quot;we&quot;, &quot;us&quot;) website and services. By
        using our website, you agree to these Terms. If you do not agree, please do not use the site.
      </p>

      <h2>About our service</h2>
      <p>
        Fowz showcases handcrafted furniture and bespoke finishing and lets you request quotes. The
        website is <strong>quote-based</strong>: it does not currently process online payments or
        checkout. Submitting a quote request does not create a binding contract; any pricing,
        availability and lead times are confirmed by us in a written quote.
      </p>

      <h2>Eligibility</h2>
      <p>
        You must be at least 18 years old and able to form a legally binding contract to use our
        services.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You agree to provide accurate, current and complete information when registering.</li>
        <li>
          New accounts require email verification before sign-in, so we can confirm your address.
        </li>
        <li>
          You are responsible for keeping your password confidential and for all activity under your
          account. Notify us promptly of any unauthorised use.
        </li>
        <li>
          We may suspend or terminate accounts that violate these Terms or are used unlawfully.
        </li>
      </ul>

      <h2>Quote requests</h2>
      <p>
        When you submit a quote request, you authorise us to contact you about it. A request is an
        enquiry, not an order or a binding agreement. Because most pieces are made to order, final
        specifications, pricing and delivery timelines are agreed in your confirmed quote before any
        work begins.
      </p>

      <h2>Products, pricing and descriptions</h2>
      <ul>
        <li>
          Product images, descriptions and dimensions are provided as a guide. As our pieces are
          handcrafted from natural materials, grain, colour and finish may vary slightly between
          items.
        </li>
        <li>Prices shown are indicative and may change; the price in your written quote applies.</li>
        <li>
          We try to keep information accurate but do not warrant that all content is free of errors,
          and we may correct any errors at any time.
        </li>
      </ul>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site for any unlawful or fraudulent purpose;</li>
        <li>attempt to gain unauthorised access to our systems or other users&apos; accounts;</li>
        <li>interfere with, disrupt or place undue load on the site;</li>
        <li>copy, scrape or reproduce our content without permission;</li>
        <li>submit false, misleading, infringing or harmful content.</li>
      </ul>

      <h2>Content you submit</h2>
      <p>
        You are responsible for the information you provide (such as quote details and messages) and
        confirm you have the right to share it. You grant us permission to use that information to
        respond to and fulfil your requests.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content on this website — including the Fowz name, logo, text, images and designs — is
        owned by or licensed to Fowz Furniture &amp; Finishing and is protected by applicable laws.
        You may not use it without our prior written consent.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The website is provided on an &quot;as is&quot; and &quot;as available&quot; basis without
        warranties of any kind, whether express or implied, to the fullest extent permitted by law.
        We do not warrant that the site will be uninterrupted, secure or error-free.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Fowz will not be liable for any indirect, incidental,
        special or consequential damages, or loss of data, arising from your use of, or inability to
        use, the website.
      </p>

      <h2>Indemnity</h2>
      <p>
        You agree to indemnify and hold Fowz harmless from any claims, losses or expenses arising out
        of your misuse of the website or breach of these Terms.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our site may contain links to third-party websites or services that we do not control. We are
        not responsible for their content or practices.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of the Republic of Kenya. Any disputes will be subject
        to the exclusive jurisdiction of the courts of Kenya.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. The updated version will be posted here with a
        revised &quot;Last updated&quot; date, and your continued use of the site means you accept the
        changes.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these Terms? Contact us at{' '}
        <a href="mailto:hello@fowzfurniture.com">hello@fowzfurniture.com</a> or{' '}
        <a href="tel:+254700000000">+254 700 000 000</a>. Fowz Furniture &amp; Finishing, Nairobi,
        Kenya.
      </p>
    </LegalLayout>
  )
}
