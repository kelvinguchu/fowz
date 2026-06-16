import { LegalLayout } from '@/components/legal/legal-layout'
import { generatedOgMetadata } from '@/lib/og'

const description = 'How Fowz Furniture & Finishing collects, uses and protects your personal data.'

export const metadata = {
  title: 'Privacy Policy — Fowz Furniture & Finishing',
  description,
  ...generatedOgMetadata({
    title: 'Privacy Policy — Fowz Furniture & Finishing',
    description,
    imageTitle: 'Privacy Policy',
    eyebrow: 'Legal',
  }),
}

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="16 June 2026">
      <p>
        Fowz Furniture &amp; Finishing (&quot;Fowz&quot;, &quot;we&quot;, &quot;us&quot; or
        &quot;our&quot;) is a furniture and finishing workshop based in Nairobi, Kenya. This Privacy
        Policy explains what personal data we collect when you use our website, how we use it, and
        the choices and rights you have. By using our website you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <p>We collect information you provide directly and information collected automatically.</p>
      <h3>Information you give us</h3>
      <ul>
        <li>
          <strong>Account details</strong> — your name, email address, phone number and password
          (stored only in encrypted/hashed form) when you create an account.
        </li>
        <li>
          <strong>Quote requests</strong> — the items you&apos;re interested in, quantities,
          customisation notes, your message, budget, preferred timeline and delivery location.
        </li>
        <li>
          <strong>Saved addresses</strong> — delivery or site addresses you choose to store.
        </li>
        <li>
          <strong>Communications</strong> — messages you send us by email, phone or our contact form.
        </li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          <strong>Cookies</strong> — we use a secure, essential cookie to keep you signed in. See
          &quot;Cookies&quot; below.
        </li>
        <li>
          <strong>Usage and device data</strong> — such as your IP address, browser type, pages
          viewed and approximate location, used to operate and secure the site.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To create and manage your account and keep you signed in.</li>
        <li>To receive, prepare and respond to your quote requests.</li>
        <li>
          To send service emails such as email verification, password resets and updates about your
          requests.
        </li>
        <li>To respond to your enquiries and provide customer support.</li>
        <li>To operate, maintain, secure and improve our website.</li>
        <li>To detect, prevent and address fraud, abuse or security issues.</li>
        <li>To comply with our legal obligations.</li>
      </ul>

      <h2>Cookies</h2>
      <p>
        We use a strictly necessary authentication cookie so that signed-in features work. It is not
        used for advertising. You can block or delete cookies in your browser settings, but some
        parts of the site (such as your account) may not function without them.
      </p>

      <h2>How we share information</h2>
      <p>
        We do not sell your personal data. We share it only with trusted service providers who help
        us run the site, and only as needed to provide their service:
      </p>
      <ul>
        <li>Email delivery (for verification, password resets and notifications).</li>
        <li>File and image storage and delivery (for product and uploaded media).</li>
        <li>Database hosting and infrastructure providers.</li>
      </ul>
      <p>
        We may also disclose information where required by law, to enforce our terms, or in
        connection with a merger, acquisition or sale of assets. These providers may process data on
        servers located outside Kenya; where they do, we take steps to ensure appropriate protection.
      </p>

      <h2>Data retention</h2>
      <p>
        We keep your personal data for as long as your account is active or as needed to provide our
        services, resolve disputes, and comply with legal obligations. You may ask us to delete your
        account and associated data at any time.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect your data, including
        password hashing and encrypted connections. No method of transmission or storage is
        completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>Your rights</h2>
      <p>
        Subject to applicable law, including Kenya&apos;s Data Protection Act, 2019, you may have the
        right to:
      </p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>correct inaccurate or incomplete data;</li>
        <li>request deletion of your data;</li>
        <li>object to or restrict certain processing;</li>
        <li>withdraw consent where processing is based on consent.</li>
      </ul>
      <p>
        To exercise any of these rights, contact us at{' '}
        <a href="mailto:hello@fowzfurniture.com">hello@fowzfurniture.com</a>.
      </p>

      <h2>Children</h2>
      <p>
        Our website is not directed to children under 18, and we do not knowingly collect data from
        them. If you believe a child has provided us data, please contact us so we can remove it.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our site may link to third-party websites (such as social media). We are not responsible for
        the privacy practices of those sites; please review their policies.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will post the updated version here
        and revise the &quot;Last updated&quot; date above. Significant changes may be communicated by
        email.
      </p>

      <h2>Contact us</h2>
      <p>
        If you have questions about this policy or how we handle your data, contact us at{' '}
        <a href="mailto:hello@fowzfurniture.com">hello@fowzfurniture.com</a> or call{' '}
        <a href="tel:+254700000000">+254 700 000 000</a>. Fowz Furniture &amp; Finishing, Nairobi,
        Kenya.
      </p>
    </LegalLayout>
  )
}
