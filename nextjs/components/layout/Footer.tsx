"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Amex, Mastercard, Paypal, Visa } from "react-payment-logos/dist/flat-rounded";
import { SiApplepay } from "@icons-pack/react-simple-icons";
import { siteConfig } from "@/config/site";

const shopLinks = [{ label: "All Products", href: "/shop" }, { label: "Lighting", href: "/shop?cat=lighting" }, { label: "Security", href: "/shop?cat=security" }];
const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Warranty", href: "/warranty" },
];
const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];

export function Footer() {
  const showPaymentMethods =
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_COMMERCE_MODE === "live";

  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] mt-auto">
      <div className="section-elevated border-b border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-4xl lg:text-5xl mb-4 tracking-tighter"><span className="metal-text">Need a second opinion?</span></h2>
            <p className="text-[var(--text-secondary)] mb-8 text-sm">Ask about product compatibility, delivery, returns, or warranty terms.</p>
            <p className="text-sm text-[var(--text-muted)] text-center">Email {siteConfig.email} or review our support policies before ordering.</p>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">Nexus</Link>
            <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">{siteConfig.description}</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Shop</h4>
            <ul className="space-y-2">{shopLinks.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Support</h4>
            <ul className="space-y-2">{supportLinks.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Legal</h4>
            <ul className="space-y-2">{legalLinks.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-[var(--text-secondary)] min-w-0"><Mail size={16} className="flex-shrink-0 text-[var(--accent)]" /><a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--accent)] transition-colors break-all">{siteConfig.email}</a></li>
              <li className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Phone size={16} className="flex-shrink-0 text-[var(--accent)]" /><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="hover:text-[var(--accent)] transition-colors">{siteConfig.phone}</a></li>
              <li><Link href="/contact" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Support details</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto]">
            <p className="text-center text-xs text-[var(--text-muted)] font-mono md:text-left">© {new Date().getFullYear()} {siteConfig.legal.companyName} All rights reserved.</p>
            {showPaymentMethods ? (
              <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3" aria-label="Payment methods">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">Payment methods</span>
                <div className="flex items-center gap-1.5">
                  <span role="img" aria-label="Visa"><Visa width={44} height={28} aria-hidden="true" /></span>
                  <span role="img" aria-label="Mastercard"><Mastercard width={44} height={28} aria-hidden="true" /></span>
                  <span role="img" aria-label="American Express"><Amex width={44} height={28} aria-hidden="true" /></span>
                  <span role="img" aria-label="PayPal"><Paypal width={44} height={28} aria-hidden="true" /></span>
                  <span role="img" aria-label="Apple Pay" className="flex h-7 w-11 items-center justify-center rounded-[4px] border border-white/10 bg-black">
                    <SiApplepay aria-hidden="true" className="text-white" size={34} />
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
