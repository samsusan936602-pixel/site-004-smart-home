import Link from "next/link";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping Policy | Nexus",
  description: "Nexus shipping destinations, rates, estimates, delays, and delivery support.",
};

export default function ShippingPage() {
  return (
    <PolicyLayout
      eyebrow="Delivery"
      title="Shipping Policy"
      summary="Where we ship, when fulfillment begins, how charges are calculated, and what happens if an order is delayed."
    >
      <section>
        <h2>1. Shipping destinations</h2>
        <p>
          Orders are currently offered for delivery to valid addresses in the
          United States. We do not ship to international addresses. Additional
          restrictions may apply to batteries, power stations, solar products,
          PO boxes, military addresses, territories, and remote locations.
        </p>
      </section>

      <section>
        <h2>2. When processing begins</h2>
        <p>
          Fulfillment begins only after payment confirmation and order
          acceptance. Creating an order record does not mean payment has been
          received or that the order has been accepted for shipment. Orders
          may be held while inventory, address, fraud, or payment details are
          reviewed.
        </p>
      </section>

      <section>
        <h2>3. Shipping estimates</h2>
        <p>
          Any processing or delivery time shown on a product page or during
          checkout is an estimate, not a guaranteed arrival date. A supported
          shipping service and its current price will be shown before payment.
          Business days exclude weekends and U.S. holidays.
        </p>
        <p>
          We will make a shipping promise only when we have a reasonable basis
          for it. If no shipment period is stated in the accepted order, the
          order will be handled within the period required by applicable law.
        </p>
      </section>

      <section>
        <h2>4. Rates and free standard shipping</h2>
        <p>
          Standard shipping is free when the merchandise subtotal is over{" "}
          ${siteConfig.shipping.freeThreshold.toFixed(2)}, after discounts and
          before taxes. Otherwise, the available service and charge are shown
          during checkout. Expedited services do not qualify for the free
          standard-shipping offer.
        </p>
      </section>

      <section>
        <h2>5. Delays and your right to cancel</h2>
        <p>
          If we cannot ship within the promised time, we will provide a revised
          shipment date and a way to either consent to the delay or cancel for
          a full refund. When the law requires affirmative consent and we do
          not receive it, the order will be cancelled and refunded. If we
          determine that an order cannot be fulfilled, we will cancel it and
          issue the required refund.
        </p>
      </section>

      <section>
        <h2>6. Address changes and cancellations</h2>
        <p>
          Contact support as soon as possible. We cannot guarantee an address
          change or cancellation after an order enters fulfillment. For
          security, we may require cancellation and a new order rather than
          redirecting a shipment.
        </p>
      </section>

      <section>
        <h2>7. Tracking, loss, and damage</h2>
        <p>
          When tracking is available, it will be sent using the contact details
          on the order. If a package is marked delivered but cannot be found,
          check the delivery location and carrier notice before contacting us.
          Report transit damage or a missing shipment promptly with the order
          number and relevant photos. We will work with the carrier and provide
          the remedy required by the order terms and applicable law.
        </p>
      </section>

      <section>
        <h2>8. Related policies</h2>
        <p>
          Read our <Link href="/returns">Return Policy</Link> and{" "}
          <Link href="/refund">Refund Policy</Link> for post-delivery remedies.
        </p>
      </section>
    </PolicyLayout>
  );
}
