"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { sanitizeProductCopy } from "@/lib/catalog/copy";
import { useUI } from "@/lib/store/ui";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";

interface Product { id: string; title: string; description?: string; price: number; compareAtPrice?: number; images: string[]; rating?: number; reviewCount?: number; badge?: string; brand?: string; variants?: { id: string; title: string; price?: number; available: boolean }[]; }

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);
  const { showToast } = useToast();
  const firstAvailableVariant = product.variants?.find(v => v.available);
  const inStock = firstAvailableVariant !== undefined;
  const hasReviews = (product.reviewCount || 0) > 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (!inStock) return;
    add({
      productId: product.id,
      variantId: firstAvailableVariant!.id,
      variantTitle: firstAvailableVariant!.title || "Default",
      title: product.title,
      price: firstAvailableVariant?.price || product.price,
      image: product.images[0] || "",
      quantity: 1,
    });
    showToast(`Added ${product.title} to cart`);
    setCart(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="bezel-outer h-full">
        <div className="bezel-inner overflow-hidden h-full flex flex-col">
          <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-[var(--surface)]">
            <img src={hovered && product.images[1] ? product.images[1] : product.images[0]} alt={product.title} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" loading="lazy" />
            {product.badge && <span className="absolute top-3 left-3 bg-[var(--accent)] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">{product.badge}</span>}
          </Link>
          <div className="p-4 flex-1 flex flex-col">
            {hasReviews && product.rating ? (
              <div className="flex items-center gap-1 mb-1.5">
                <Star size={12} className="fill-[var(--accent)] text-[var(--accent)]" />
                <span className="text-xs text-[var(--text-secondary)]">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-[var(--text-muted)]">({product.reviewCount})</span>
              </div>
            ) : null}
            <Link href={`/product/${product.id}`} className="block">
              <h3 className="text-sm font-medium text-[var(--text)] mb-1 line-clamp-1 hover:text-[var(--accent)] transition-colors">{product.title}</h3>
            </Link>
            <p className="text-xs text-[var(--text-secondary)] mb-3 line-clamp-2 flex-1">{sanitizeProductCopy(product.description || "")}</p>
            <div className="flex items-center justify-between gap-2 mt-auto">
              <span className="font-display text-lg text-[var(--text)]">{formatUSD(product.price)}</span>
              {inStock ? (
                <button onClick={handleQuickAdd} className="bg-[var(--accent)] text-white hover:opacity-90 px-3 py-2 rounded-sm text-xs uppercase tracking-wider flex items-center gap-1.5 glow-cta transition-opacity"><ShoppingBag size={12} /> Add</button>
              ) : (
                <span className="text-xs uppercase tracking-wider text-[var(--text-muted)]">Sold Out</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
