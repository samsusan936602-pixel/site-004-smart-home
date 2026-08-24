import Link from "next/link";
import type { Metadata } from "next";
import { Building2, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { PolicyLayout } from "@/components/policy/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Nexus",
  description: "Contact Nexus about products, orders, shipping, returns, refunds, privacy, or warranties.",
};

const topics = [
  {
    icon: Truck,
    title: "Order and delivery",
    text: "Include your order number and the email used at checkout.",
    href: "/shipping",
    label: "Shipping policy",
  },
  {
    icon: RotateCcw,
    title: "Returns and refunds",
    text: "Contact us within the applicable return window before sending an item.",
    href: "/returns",
    label: "Return policy",
  },
  {
    icon: ShieldCheck,
    title: "Warranty support",
    text: "Include the product name, model, and a description of the issue.",
    href: "/warranty",
    label: "Warranty information",
  },
];

export default function ContactPage() {
  return (
    <PolicyLayout
      eyebrow="Support"
      title="Contact Nexus"
      summary="Get help with product compatibility, orders, delivery, returns, refunds, privacy, or manufacturer warranty information."
    >
      <section>
        <h2>Email support</h2>
        <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
          <div className="flex items-start gap-3">
            <Mail size={20} className="mt-0.5 text-[var(--accent)]" />
            <div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                {siteConfig.email}
              </a>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                We aim to respond within two business days.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
          <div className="flex items-start gap-3">
            <Phone size={20} className="mt-0.5 text-[var(--accent)]" />
            <div>
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                {siteConfig.phone}
              </a>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Call us for pre-purchase and order support.
              </p>
            </div>
          </div>
        </div>
        <p>
          Never email a password, full payment-card number, card security code,
          or bank-account credentials. Nexus support will not ask for them by
          email.
        </p>
      </section>

      <section>
        <h2>Business information</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
            <Building2 size={20} className="text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-4 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Store operator
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {siteConfig.legal.companyName}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Nexus is operated by {siteConfig.legal.companyName}.
            </p>
          </div>
          <address className="not-italic rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 text-sm text-[var(--text-secondary)]">
            <MapPin size={20} className="text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-4 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Business address
            </p>
            <p className="mt-1 text-[var(--text)]">
              {siteConfig.legal.businessAddress.streetAddress}
              <br />
              {siteConfig.legal.businessAddress.locality}, {siteConfig.legal.businessAddress.region}{" "}
              {siteConfig.legal.businessAddress.postalCode}
              <br />
              {siteConfig.legal.businessAddress.country}
            </p>
          </address>
        </div>
      </section>

      <section>
        <h2>What can we help with?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-[var(--radius-md)] border border-[var(--border)] p-5"
            >
              <topic.icon size={20} className="text-[var(--accent)]" />
              <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm">{topic.text}</p>
              <Link
                href={topic.href}
                className="mt-4 inline-block text-sm text-[var(--accent)] link-underline"
              >
                {topic.label}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </PolicyLayout>
  );
}
