"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, RotateCcw, Truck, ChevronRight, Lightbulb, Plug, Thermometer, Camera, Cpu, Battery, Star, Wifi } from "lucide-react";
import { api } from "@/lib/api/client";
import { Product } from "@/lib/api/types";
import { allProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { useEffect, useState } from "react";


const ti = [
  { icon: Truck, title: "Free U.S. Shipping", desc: "Standard service over $50" },
  { icon: ShieldCheck, title: "Warranty Information", desc: "Coverage varies by product" },
  { icon: RotateCcw, title: "7-Day Returns", desc: "See eligibility details" },
  { icon: Star, title: "Selected Catalog", desc: "Six focused categories" },
];
const ct = [
  { icon: Lightbulb, name: "Smart Lighting", desc: "WiFi bulbs & strips", cat: "lighting" },
  { icon: Plug, name: "Plugs & Outlets", desc: "Automated power", cat: "plugs" },
  { icon: Thermometer, name: "Sensors", desc: "Motion & climate", cat: "sensors" },
  { icon: Camera, name: "Security", desc: "Cameras & locks", cat: "security" },
  { icon: Cpu, name: "Hubs & Controllers", desc: "Central control", cat: "hubs" },
  { icon: Battery, name: "Power & Chargers", desc: "Stations & solar", cat: "chargers" },
];
const og = [
  { icon: Wifi, title: "Focused Selection", desc: "A catalog organized across lighting, power, sensing, security, control, and charging." },
  { icon: ShieldCheck, title: "Clear Warranty Terms", desc: "Manufacturer coverage varies. Request the product-specific written terms before purchase." },
  { icon: Cpu, title: "Compatibility Guidance", desc: "Compare protocols, variants, and manufacturer requirements before choosing a device." },
];

export default function HomePage() {
  const [f, setF] = useState<Product[]>([]);
  const [ld, setLd] = useState(true);
  useEffect(() => { api.getProducts({ limit: 4 }).then((l) => { setF(l); setLd(false); }); }, []);
  return (<>
    {/* 1. HERO — Editorial Split */}
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden radial-mesh">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.07] blur-3xl" style={{ background: "var(--accent)" }} />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-full opacity-[0.04] blur-3xl" style={{ background: "#60A5FA" }} />
      </div>
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-[var(--accent)] text-sm font-mono tracking-[0.2em] mb-4">SMART HOME CATALOG</motion.p>
            <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.1}} className="font-display text-5xl lg:text-7xl leading-[0.95] mb-6 tracking-tighter">
              <span className="block text-[var(--text)]">Engineer your</span>
              <span className="block brand-text">home's intelligence</span>
            </motion.h1>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.3}} className="text-[var(--text-secondary)] text-lg mb-8 max-w-lg leading-relaxed">Smart home accessories from brands like LIFX, Shelly, eufy, Jackery, and Wyze, organized with clear shipping, return, and warranty information.</motion.p>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.4}} className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary glow-cta flex items-center gap-2">Shop Devices <ChevronRight size={18} /></Link>
              <Link href="/about" className="btn-ghost">Learn More</Link>
            </motion.div>
          </div>
          <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{duration:0.8,delay:0.2}} className="relative">
            <div className="bezel-outer max-w-md mx-auto">
              <div className="bezel-inner aspect-square overflow-hidden relative">
                <img src={allProducts.find(p=>p.categorySlug==="lighting")!.images[0]} alt="Smart home lighting" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-lg font-medium text-white" style={{fontFamily:"var(--font-display)"}}>Whole-Home Control</span>
                  <p className="text-sm text-white/60 mt-1">Compare by category and protocol.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* 2. TRUST STRIP */}
    <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ti.map((item,i)=>(<RevealOnScroll key={i} delay={i*0.08} className="flex items-center gap-3">
            <item.icon size={22} className="text-[var(--accent)] flex-shrink-0" />
            <div><p className="text-sm font-medium text-[var(--text)]">{item.title}</p><p className="text-xs text-[var(--text-muted)]">{item.desc}</p></div>
          </RevealOnScroll>))}
        </div>
      </div>
    </section>

    {/* 3. CATEGORIES — Asymmetrical Bento */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Browse by category</span></h2>
      </RevealOnScroll>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {ct.map((cat,i)=>{
          const productImg = allProducts.find(p => p.categorySlug === cat.cat)!.images[0];
          return (
          <RevealOnScroll key={i} delay={i*0.08} className={i===0||i===5?"lg:col-span-2":""}>
            <Link href={`/shop?cat=${cat.cat}`} className="group block">
              <div className="bezel-outer h-full">
                <div className="bezel-inner overflow-hidden relative aspect-[4/3]">
                  <img src={productImg} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <cat.icon size={24} className="text-[var(--accent)] mb-2" />
                    <h3 className="font-display text-lg text-white mb-1">{cat.name}</h3>
                    <p className="text-xs text-white/50">{cat.desc}</p>
                  </div>
                </div>
              </div>
            </Link>
          </RevealOnScroll>
          );
        })}
      </div>
    </section>

    {/* 4. FEATURED PRODUCTS */}
    <section className="section-elevated py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <RevealOnScroll className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div><h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Top picks</span></h2></div>
          <Link href="/shop" className="btn-ghost px-6 py-3 rounded-full text-sm flex items-center gap-2">View All <ChevronRight size={16} /></Link>
        </RevealOnScroll>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ld?Array.from({length:4}).map((_,i)=><div key={i} className="h-96 skeleton-shimmer rounded-[var(--radius-lg)]" />):f.slice(0,4).map((p,i)=><ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>

    {/* 5. TECH SPECS — Feature Grid */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter mb-4"><span className="metal-text">Why Nexus</span></h2>
        <p className="text-[var(--text-secondary)] max-w-xl">Three catalog principles that help you compare products, compatibility requirements, and purchase terms more clearly.</p>
      </RevealOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {og.map((o,i)=>(
          <RevealOnScroll key={i} delay={i*0.1}>
            <div className="bezel-outer h-full">
              <div className="bezel-inner p-8">
                <o.icon size={32} className="text-[var(--accent)] mb-4" />
                <h3 className="font-display text-2xl mb-3 text-[var(--text)]">{o.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{o.desc}</p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>

    {/* 6. BRAND STORY — Editorial Split */}
    <section className="section-elevated py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <RevealOnScroll>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tighter mb-6"><span className="metal-text">Our promise</span></h2>
            <div className="divider-brand w-32 mb-6" />
            <p className="text-[var(--text-secondary)] text-base mb-4 leading-relaxed">Nexus lists smart home accessories from brands including LIFX, Shelly, eufy, Jackery, and Wyze.</p>
            <p className="text-[var(--text-secondary)] text-base mb-8 leading-relaxed">We organize product specifications and compatibility details so you can compare devices in one catalog. Manufacturer coverage varies by product.</p>
            <Link href="/about" className="btn-ghost px-6 py-3 rounded-full text-sm flex items-center gap-2">Our Story <ChevronRight size={16} /></Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <div className="bezel-outer">
              <div className="bezel-inner aspect-[4/3] overflow-hidden">
                <img src={allProducts.find(p=>p.categorySlug==="security")!.images[0]} alt="Smart home security" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    {/* 7. BRANDS WE CARRY */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Brands we carry</span></h2>
      </RevealOnScroll>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {["LIFX", "Shelly", "eufy", "Jackery", "Wyze", "LOQED", "Nanit", "Zendure"].map((brand, i) => (
          <RevealOnScroll key={i} delay={i*0.05}>
            <div className="bezel-outer h-full">
              <div className="bezel-inner p-6 flex items-center justify-center">
                <span className="font-display text-sm text-[var(--text-secondary)] tracking-wider">{brand}</span>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>

    {/* 8. CTA */}
    <section className="section-elevated py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 text-center">
        <RevealOnScroll>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tighter mb-4"><span className="metal-text">Ready to get started?</span></h2>
          <p className="text-[var(--text-secondary)] text-base mb-8 max-w-xl mx-auto">Browse the full catalog of smart home accessories. U.S. standard shipping is free on orders over $50.</p>
          <Link href="/shop" className="btn-primary glow-cta inline-flex items-center gap-2">Shop All Products <ChevronRight size={18} /></Link>
        </RevealOnScroll>
      </div>
    </section>

  </>);
}
