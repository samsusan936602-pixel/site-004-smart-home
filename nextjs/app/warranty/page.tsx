import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Warranty Information | Nexus",
  description: "How to review product-specific manufacturer warranty terms before purchase.",
};

export default function WarrantyPage() {
  return (
    <PolicyLayout
      eyebrow="Product support"
      title="Warranty Information"
      summary="Manufacturer coverage varies by product. Review the specific written terms before purchase."
    >
      <section>
        <h2>1. Product-specific coverage</h2>
        <p>
          Some products include a written limited warranty from the
          manufacturer; others may have different coverage or no written
          manufacturer warranty. The warrantor, duration, covered defects,
          exclusions, remedies, registration rules, and service process are
          controlled by the terms for the specific product.
        </p>
      </section>

      <section>
        <h2>2. Read warranty terms before purchase</h2>
        <p>
          To request the written manufacturer warranty for a product before
          purchase, email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with
          the product name and model. We will provide the available terms or
          direct you to the manufacturer&apos;s official warranty page. Do not
          rely on a general site statement as a substitute for the
          product-specific written warranty.
        </p>
      </section>

      <section>
        <h2>3. Making a warranty claim</h2>
        <p>
          Contact us with the order number, product model, serial number if
          applicable, a description of the issue, and supporting photos or
          video. We can help identify the applicable manufacturer process, but
          the manufacturer may require direct submission, troubleshooting,
          proof of purchase, or return of the product.
        </p>
      </section>

      <section>
        <h2>4. Returns are separate</h2>
        <p>
          The store return window and a manufacturer warranty are different.
          An eligible item may be returned under the Return Policy during the
          return window. After that period, an issue may still be covered by
          the applicable manufacturer warranty.
        </p>
      </section>

      <section>
        <h2>5. Statutory rights</h2>
        <p>
          Nothing on this page excludes or limits implied warranties,
          consumer guarantees, or other rights that cannot lawfully be
          excluded or limited. Those rights vary by jurisdiction.
        </p>
      </section>
    </PolicyLayout>
  );
}
