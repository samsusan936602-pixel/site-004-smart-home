import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility Statement | Nexus",
  description: "Nexus accessibility approach, accommodation process, and feedback contact.",
};

export default function AccessibilityPage() {
  return (
    <PolicyLayout
      eyebrow="Accessibility"
      title="Accessibility Statement"
      summary="Nexus aims to make the storefront usable by as many people as possible and welcomes feedback about barriers."
    >
      <section>
        <h2>Our approach</h2>
        <p>
          We work to support keyboard navigation, visible focus, meaningful
          labels, readable contrast, reduced-motion preferences, and content
          that can be understood with assistive technology. Accessibility is
          an ongoing practice, and this statement is not a claim that every
          page or third-party service is free of barriers.
        </p>
      </section>

      <section>
        <h2>Request help or an accommodation</h2>
        <p>
          If you cannot access information or complete a task, email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Please
          identify the page, the task you were trying to complete, the browser
          or assistive technology you use if you wish to share it, and your
          preferred response format. We will work with you to provide a
          reasonable accommodation or an alternative way to access the
          information.
        </p>
      </section>

      <section>
        <h2>Third-party content</h2>
        <p>
          Product images, payment services, carrier tools, and manufacturer
          resources may be provided by third parties. We welcome reports about
          barriers in those integrations and will address what we control or
          help identify an alternative where practicable.
        </p>
      </section>

      <section>
        <h2>Feedback</h2>
        <p>
          Accessibility feedback is reviewed with other support requests. We
          aim to acknowledge a report within two business days, although the
          time needed to resolve an issue depends on its complexity and any
          third-party involvement.
        </p>
      </section>
    </PolicyLayout>
  );
}
