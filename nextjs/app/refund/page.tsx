import Link from "next/link";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy | Nexus",
  description: "When Nexus refunds are available, how amounts are calculated, and expected timing.",
};

export default function RefundPage() {
  return (
    <PolicyLayout
      eyebrow="Refunds"
      title="Refund Policy"
      summary="When a refund is available, what amount is returned, and how long the credit may take to appear."
    >
      <section>
        <h2>1. Returned products</h2>
        <p>
          A product approved under the <Link href="/returns">Return Policy</Link>{" "}
          is refunded to the original payment method after receipt and
          inspection. A refund may be reduced only by charges clearly allowed
          in that policy, such as the disclosed $7.95 return-shipping charge
          for an approved non-defective return.
        </p>
      </section>

      <section>
        <h2>2. Cancellations before shipment</h2>
        <p>
          If an accepted, paid order is cancelled before shipment, the product
          price, tax, and any shipping charge collected for the cancelled items
          will be refunded. Contact{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> promptly;
          cancellation cannot be guaranteed after fulfillment begins.
        </p>
      </section>

      <section>
        <h2>3. Shipping delays or inability to fulfill</h2>
        <p>
          If we cannot ship within the promised period, you will be offered the
          choice required by applicable law, including the option to cancel for
          a full refund. If we cannot fulfill the order, it will be cancelled
          and the full amount paid for unshipped merchandise, including
          applicable shipping charges, will be refunded.
        </p>
      </section>

      <section>
        <h2>4. Damaged, defective, or incorrect items</h2>
        <p>
          Contact us within 7 calendar days after delivery with the order
          number and supporting photos. If confirmed, we will provide an
          appropriate remedy such as a replacement, repair path, or refund,
          including reasonable return shipping where applicable. Rights under
          a product warranty or applicable law may continue after the return
          window.
        </p>
      </section>

      <section>
        <h2>5. Timing</h2>
        <p>
          Approved return refunds are submitted within 3–5 business days after
          inspection. Refunds required because an order cannot be shipped are
          issued within the time required by law. After submission, the
          original payment provider or financial institution may take 5–10
          business days to display the credit.
        </p>
      </section>

      <section>
        <h2>6. Refund destination</h2>
        <p>
          Refunds are sent to the original payment method unless applicable law
          requires another method. We do not issue a refund to a different card,
          account, or person. If the original account is closed, contact the
          issuing financial institution after we confirm submission.
        </p>
      </section>

      <section>
        <h2>7. Charge questions</h2>
        <p>
          If you do not recognize a charge or believe a refund amount is
          incorrect, contact support with the order number. Never send a full
          card number or security code by email.
        </p>
      </section>
    </PolicyLayout>
  );
}
