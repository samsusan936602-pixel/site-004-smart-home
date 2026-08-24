import Link from "next/link";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service | Nexus",
  description: "Terms governing use of the Nexus storefront and product orders.",
};

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Legal"
      title="Terms of Service"
      summary="These terms govern use of the Nexus storefront and orders placed through it."
    >
      <section>
        <h2>1. Agreement and eligibility</h2>
        <p>
          By using {siteConfig.domain}, you agree to these Terms and acknowledge our{" "}
          <Link href="/privacy">Privacy Policy</Link>. You must be at least 18
          years old or the age of majority where you live to place an order.
          If you do not agree, do not submit an order. The Nexus storefront is
          operated by {" "}{siteConfig.legal.companyName}.
        </p>
      </section>

      <section>
        <h2>2. Product information and compatibility</h2>
        <p>
          We work to present accurate product names, images, prices,
          availability, specifications, and compatibility information.
          Manufacturers may change product features, packaging, firmware, app
          requirements, regional support, or included accessories. Review the
          model, electrical requirements, radio protocols, ecosystem support,
          and installation needs before ordering.
        </p>
        <p>
          Product descriptions and images may include manufacturer-supplied
          content. Brand names and trademarks belong to their respective
          owners and do not imply sponsorship or endorsement of Nexus.
        </p>
      </section>

      <section>
        <h2>3. Safety and installation</h2>
        <p>
          Follow manufacturer instructions and applicable electrical,
          building, battery, and fire-safety requirements. Products involving
          mains wiring, locks, security systems, or high-capacity batteries may
          require a qualified professional. Smart-home or security devices are
          not a substitute for emergency services, code-required alarms, or
          appropriate supervision.
        </p>
      </section>

      <section>
        <h2>4. Prices, availability, and errors</h2>
        <p>
          Prices are shown in U.S. dollars unless stated otherwise. Taxes and
          shipping are added as shown before payment. Product availability and
          prices may change before an order is accepted. We may correct an
          obvious error, reject an order, or limit quantities; if payment has
          already been collected for an order we reject, we will refund it.
        </p>
      </section>

      <section>
        <h2>5. Orders and acceptance</h2>
        <p>
          Submitting or creating an order is an offer to buy and is not
          acceptance. An order is subject to inventory, payment authorization,
          fraud review, shipping restrictions, and acceptance by Nexus.
          Fulfillment does not begin before payment confirmation. We will
          provide the order status using the contact information supplied.
        </p>
      </section>

      <section>
        <h2>6. Payment</h2>
        <p>
          Payment methods actually available will be displayed before payment.
          You represent that you are authorized to use the selected method and
          that billing information is accurate. Payment credentials must be
          entered only into the designated payment provider interface, not sent
          to support by email.
        </p>
      </section>

      <section>
        <h2>7. Shipping, returns, refunds, and warranties</h2>
        <p>
          The <Link href="/shipping">Shipping Policy</Link>,{" "}
          <Link href="/returns">Return Policy</Link>,{" "}
          <Link href="/refund">Refund Policy</Link>, and{" "}
          <Link href="/warranty">Warranty Information</Link> form part of these
          Terms. Manufacturer warranty coverage varies by product and is
          separate from the store return window.
        </p>
      </section>

      <section>
        <h2>8. Device-local accounts and orders</h2>
        <p>
          In the current storefront, account and order records are stored in
          your browser. You are responsible for access to your device and
          browser profile. Clearing site data, using a different browser, or
          losing the device may make those records unavailable. Do not treat a
          device-local account as a permanent receipt archive.
        </p>
      </section>

      <section>
        <h2>9. Acceptable use</h2>
        <p>
          You may not interfere with the storefront, bypass access or purchase
          limits, introduce malicious code, scrape the site in a way that
          disrupts service, misuse another person&apos;s information, or use
          the storefront for unlawful or fraudulent activity.
        </p>
      </section>

      <section>
        <h2>10. Intellectual property</h2>
        <p>
          The Nexus name, site design, and original storefront content are
          protected by applicable intellectual-property law. Product names,
          trademarks, images, and manufacturer-supplied materials remain the
          property of their respective owners or licensors. No rights are
          transferred except the limited right to use the storefront for its
          intended purpose.
        </p>
      </section>

      <section>
        <h2>11. Disclaimers and consumer rights</h2>
        <p>
          To the maximum extent permitted by law, the storefront is provided
          on an as-available basis and we do not promise uninterrupted or
          error-free operation. Nothing in these Terms excludes or limits an
          implied warranty, statutory guarantee, remedy, or other consumer
          right that cannot lawfully be excluded or limited.
        </p>
      </section>

      <section>
        <h2>12. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, Nexus is not liable for
          indirect, incidental, special, or consequential loss arising from the
          storefront. Any limitation applies only to the extent lawful and does
          not apply where liability cannot be limited, including liability
          arising from fraud, willful misconduct, or other non-waivable rights.
        </p>
      </section>

      <section>
        <h2>13. Governing law and disputes</h2>
        <p>
          These Terms are governed by {siteConfig.legal.governingLaw}, without
          regard to conflict-of-law rules. This choice does not deprive you of
          mandatory protections or a forum available under applicable consumer
          law. Contact support first so we can try to resolve an issue.
        </p>
      </section>

      <section>
        <h2>14. Changes and severability</h2>
        <p>
          Updated Terms apply prospectively from the posted effective date,
          unless law requires otherwise. Terms in effect when an order was
          accepted continue to govern that order. If a provision is
          unenforceable, the remaining provisions continue to apply.
        </p>
      </section>

      <section>
        <h2>15. Contact</h2>
        <p>
          Questions can be sent to{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or
          through our <Link href="/contact">Contact page</Link>.
        </p>
      </section>
    </PolicyLayout>
  );
}
