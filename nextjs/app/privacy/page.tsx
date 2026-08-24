import Link from "next/link";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Nexus",
  description: "How Nexus handles storefront, account, checkout, and technical request data.",
};

export default function PrivacyPage() {
  return (
    <PolicyLayout
      eyebrow="Privacy"
      title="Privacy Policy"
      summary="This policy explains what information is handled when you browse, create a device-local account, prepare an order, or contact Nexus."
    >
      <section>
        <h2>1. Scope and current data flow</h2>
        <p>
          This policy applies to {siteConfig.domain} and the Nexus storefront,
          which is operated by {siteConfig.legal.companyName}. In
          the current account and checkout experience, account, cart, and order
          records are stored in your browser. They are not sent to an account
          or order database. A future payment or fulfillment connection may
          change that data flow; we will update this notice before collecting
          information in a new way.
        </p>
      </section>

      <section>
        <h2>2. Categories of information</h2>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Examples and source</th>
                <th>Purpose and retention</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Identifiers</td>
                <td>
                  Name, email, phone number, and delivery address entered
                  directly by you.
                </td>
                <td>
                  Account access, checkout preparation, and order display.
                  Browser copies remain until you clear this site&apos;s stored
                  data.
                </td>
              </tr>
              <tr>
                <td>Commercial information</td>
                <td>
                  Cart contents, selected variants, quantities, prices,
                  shipping method, and device-local order history.
                </td>
                <td>
                  Cart, quote, and order functions. Browser copies remain until
                  you delete them.
                </td>
              </tr>
              <tr>
                <td>Account authentication data</td>
                <td>
                  A salted cryptographic password verifier created from the
                  password you enter. Your plain-text password is not stored.
                </td>
                <td>
                  Device-local sign-in. It remains until the account data is
                  cleared from the browser.
                </td>
              </tr>
              <tr>
                <td>Preferences</td>
                <td>
                  Privacy-notice status and other storefront preferences saved
                  by your browser.
                </td>
                <td>
                  Remembering your choices until you clear them.
                </td>
              </tr>
              <tr>
                <td>Technical request data</td>
                <td>
                  IP address, browser type, requested URL, timestamps, and
                  similar request data that hosting infrastructure may process
                  automatically.
                </td>
                <td>
                  Delivering the site, maintaining security, and diagnosing
                  failures. Retention is controlled by the applicable
                  infrastructure provider&apos;s operational settings.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>3. How information is used</h2>
        <ul>
          <li>Provide search, cart, account, quote, and order functions.</li>
          <li>Respond to support, return, refund, and warranty requests.</li>
          <li>Protect the storefront and troubleshoot technical problems.</li>
          <li>Comply with applicable law and enforce our terms.</li>
        </ul>
        <p>
          We do not use sensitive personal information to infer
          characteristics about you.
        </p>
      </section>

      <section>
        <h2>4. Disclosure and third-party services</h2>
        <p>
          We do not sell or share personal information for cross-context
          behavioral advertising. Product images are delivered by Shopify CDN.
          When your browser requests those images, Shopify or its service
          providers may receive technical request data such as your IP address,
          browser details, referring page, and request time. Hosting and
          security providers may process similar technical data to deliver and
          protect the storefront.
        </p>
        <p>
          We may disclose information when required by law, to protect rights
          and safety, or to a service provider acting under instructions to
          perform a requested business function. We do not currently use
          third-party advertising pixels.
        </p>
      </section>

      <section>
        <h2>5. Local storage, cookies, and retention</h2>
        <p>
          The storefront uses browser localStorage for cart, account, order,
          and privacy-notice data. LocalStorage is not a cookie, but it can
          persist between visits. The current storefront does not set
          advertising cookies. Essential infrastructure may use technical
          mechanisms necessary to deliver or secure its services.
        </p>
        <p>
          Device-local data has no automatic expiration unless the feature
          states otherwise. You can delete it by clearing site data for
          {siteConfig.domain} in your browser. Signed-in sessions have an expiration
          time, but the locally saved account record remains until deleted.
        </p>
      </section>

      <section>
        <h2>6. California Do Not Track disclosures</h2>
        <p>
          The storefront does not collect personal information across
          third-party websites for behavioral advertising, so browser Do Not
          Track signals do not change its behavior. Where legally required, an
          opt-out preference signal such as Global Privacy Control will be
          treated as a request not to sell or share personal information. We do
          not currently sell or share that information.
        </p>
      </section>

      <section>
        <h2>7. Your choices and privacy rights</h2>
        <p>
          Depending on where you live and applicable law, you may have rights
          to know, access, correct, delete, or obtain a copy of personal
          information, and to opt out of certain sale, sharing, or targeted
          advertising. You also have the right not to receive discriminatory
          treatment for exercising a privacy right.
        </p>
        <p>
          For browser-only data, you can review it through the account, cart,
          and order interfaces or delete it by clearing this site&apos;s stored
          data. For a request concerning information held by Nexus, email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We may
          need to verify your identity and authority before completing a
          request. An authorized agent may submit a request on your behalf with
          proof of authorization.
        </p>
      </section>

      <section>
        <h2>8. Security and device access</h2>
        <p>
          We use reasonable safeguards appropriate to the information handled,
          but no system is completely secure. Because current account and order
          information is stored in your browser, anyone with access to your
          device or browser profile may be able to view it. Use a trusted
          device and sign out when appropriate.
        </p>
      </section>

      <section>
        <h2>9. Children</h2>
        <p>
          The storefront is not directed to children under 13, and we do not
          knowingly collect personal information from children under 13. If
          you believe a child has provided information, contact us so we can
          address the request.
        </p>
      </section>

      <section>
        <h2>10. Changes to this policy</h2>
        <p>
          Material changes will be posted on this page with a new effective
          date. When appropriate, we will provide an additional notice before a
          change takes effect.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          Privacy questions and requests can be sent to{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or
          through our <Link href="/contact">Contact page</Link>.
        </p>
      </section>
    </PolicyLayout>
  );
}
