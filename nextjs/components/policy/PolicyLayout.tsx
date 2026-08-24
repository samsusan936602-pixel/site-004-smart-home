import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function PolicyLayout({
  eyebrow = "Store policy",
  title,
  summary,
  children,
}: {
  eyebrow?: string;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <main className="commerce-shell">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-tighter text-[var(--text)] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--text-secondary)]">
            {summary}
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
            Effective and last updated: {siteConfig.legal.policyEffectiveDate}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="bezel-outer">
            <article className="bezel-inner policy-content p-6 sm:p-10">
              {children}
            </article>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
            <p>Questions about this policy?</p>
            <Link href="/contact" className="text-[var(--accent)] link-underline">
              Contact Nexus support
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
