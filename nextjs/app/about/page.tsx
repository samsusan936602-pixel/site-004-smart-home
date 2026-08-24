'use client';
import { Reveal } from '@/components/Reveal';
import { allProducts } from '@/lib/data/products';
import { siteConfig } from '@/config/site';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-28">
      <Reveal>
        <h1 className="font-display text-4xl tracking-tighter text-[var(--text)]">About Nexus</h1>
      </Reveal>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Reveal>
          <div className="space-y-4 text-sm leading-relaxed opacity-75">
            <p className="text-[var(--text-secondary)]">Nexus is a smart home accessories retailer that brings lighting, power, sensing, security, control, and charging products into one focused catalog.</p>
            <p className="text-[var(--text-secondary)]">We carry devices from LIFX, Shelly, eufy, Jackery, Wyze, LOQED, Nanit, and other manufacturers. Compatibility and regional requirements vary by model.</p>
            <p className="text-[var(--text-secondary)]">We present product details alongside clear shipping, return, refund, and warranty information so customers can review the terms before ordering.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="bezel-outer">
            <div className="bezel-inner aspect-video overflow-hidden">
              <img src={allProducts.find(p=>p.categorySlug==="hubs")!.images[0]} alt="Smart home hub" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-16">
        <div id="contact" className="bezel-outer">
          <div className="bezel-inner p-8">
            <h2 className="text-2xl font-display text-[var(--text)]">Contact Us</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Email us at {siteConfig.email}, or visit the dedicated Contact page for support guidance.</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
