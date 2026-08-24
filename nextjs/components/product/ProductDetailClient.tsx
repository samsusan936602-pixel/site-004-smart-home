'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';
import { Reveal } from '@/components/Reveal';
import type { Product } from '@/lib/api/types';
import { sanitizeProductCopy } from '@/lib/catalog/copy';
import { Check, Minus, Plus, Star, X } from 'lucide-react';

export function ProductDetailClient({ product }: { product: Product }) {
  const firstAvailIdx = product.variants.findIndex((v) => v.available);
  const [selectedVariant, setSelectedVariant] = useState(firstAvailIdx >= 0 ? firstAvailIdx : 0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [showStickyBar, setShowStickyBar] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (detailsRef.current) observer.observe(detailsRef.current);
    return () => observer.disconnect();
  }, [product]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const variant = product.variants[selectedVariant];
  const variantAvailable = variant ? variant.available : false;
  const images = product.images;
  const shortDescription = sanitizeProductCopy(product.description);
  const longDescription = sanitizeProductCopy(product.longDescription || product.description);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <nav className="mb-4 text-xs opacity-50">
        <Link href="/" className="hover:opacity-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:opacity-100">Shop</Link>
        <span className="mx-2">/</span>
        <span className="opacity-70">{product.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          <div className="flex gap-2 md:flex-col overflow-x-auto md:overflow-y-auto md:max-h-[600px]">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)} aria-label={`View image ${i + 1}`}
                className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all"
                style={{ borderColor: i === activeImage ? 'var(--accent)' : 'var(--border)' }}>
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-2xl cursor-crosshair"
            style={{ background: 'var(--surface)' }}
            onMouseEnter={() => setZooming(true)}
            onMouseLeave={() => setZooming(false)}
            onMouseMove={handleMouseMove}>
            <img src={images[activeImage]} alt={product.title}
              className="w-full aspect-square object-cover transition-transform duration-200"
              style={zooming ? { transform: 'scale(2)', transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
              fetchPriority="high" />
            <div className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-xs"
              style={{ background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
              {activeImage + 1} / {images.length}
            </div>
          </div>
        </div>

        <div ref={detailsRef} className="flex flex-col">
          <div className="md:sticky md:top-24">
            <h1 className="text-2xl font-semibold md:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
              {product.title}
            </h1>
            {(product.reviewCount || 0) > 0 ? (
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm" style={{ color: 'var(--accent)' }}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-xs opacity-50">({product.reviewCount} reviews)</span>
              </div>
            ) : null}

            <div className="mt-4 text-3xl font-bold" style={{ color: 'var(--accent)' }}>
              {formatUSD(variant?.price || product.price)}
            </div>

            <p className="mt-3 text-sm leading-relaxed opacity-70">{shortDescription}</p>

            {product.variants.length > 1 && (
              <div className="mt-6">
                <div className="text-sm font-medium mb-3">
                  {product.variants[0]?.title?.includes(':') ? product.variants[0].title.split(':')[0].trim() : 'Options'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button key={v.id} onClick={() => { setSelectedVariant(i); setActiveImage(0); }}
                      className="relative rounded-full border px-4 py-2 text-sm transition-all"
                      style={{
                        borderColor: i === selectedVariant ? 'var(--accent)' : 'var(--border)',
                        background: i === selectedVariant ? 'var(--accent)' : 'transparent',
                        color: i === selectedVariant ? '#fff' : 'var(--text)',
                        opacity: v.available ? 1 : 0.4,
                      }}
                      disabled={!v.available}
                      aria-label={`${v.title}${v.available ? '' : ' (unavailable)'}`}>
                      {v.title}
                      {!v.available && (
                        <X
                          size={12}
                          className="absolute -right-1 -top-1"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full border" style={{ borderColor: 'var(--border)' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-sm hover:opacity-70" aria-label="Decrease quantity"><Minus size={14} aria-hidden="true" /></button>
                <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-sm hover:opacity-70" aria-label="Increase quantity"><Plus size={14} aria-hidden="true" /></button>
              </div>
              <button
                onClick={() => {
                  if (!variantAvailable) return;
                  add({
                    productId: product.id,
                    variantId: variant?.id || '',
                    variantTitle: variant?.title || 'Default',
                    title: product.title,
                    price: variant?.price || product.price,
                    image: images[0],
                    quantity: qty,
                  });
                  setCart(true);
                }}
                disabled={!variantAvailable}
                className="flex-1 rounded-full py-3.5 text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: 'var(--accent)', color: '#fff' }}>
                {variantAvailable ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            <div className="mt-4 rounded-xl p-4 text-xs space-y-2" style={{ background: 'var(--surface-elevated)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2"><Check size={14} className="shrink-0 text-[var(--accent)]" aria-hidden="true" /><span>Free U.S. standard shipping on orders over $50</span></div>
              <div className="flex items-center gap-2"><Check size={14} className="shrink-0 text-[var(--accent)]" aria-hidden="true" /><span>Shipping estimate confirmed before payment</span></div>
              <div className="flex items-center gap-2"><Check size={14} className="shrink-0 text-[var(--accent)]" aria-hidden="true" /><span><Link href="/returns" className="text-[var(--accent)] hover:underline"><strong>7-day</strong> eligible returns</Link></span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <Reveal>
          <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Product Details</h2>
            <div className="space-y-3 text-sm">
              <p className="whitespace-pre-line text-[var(--text-secondary)] leading-relaxed">{longDescription}</p>
              <p className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-3 text-xs leading-5 text-[var(--text-muted)]">
                Product specifications and compatibility details are
                manufacturer-supplied and may change. Verify requirements and{" "}
                <Link href="/warranty" className="text-[var(--accent)] hover:underline">
                  product-specific warranty terms
                </Link>{" "}
                before purchase.
              </p>
              <dl className="space-y-3">
                {Object.entries(product.specs || {}).map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <dt className="opacity-50">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
                {product.materials?.length > 0 && (
                  <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <dt className="opacity-50">Materials</dt>
                    <dd className="font-medium">{product.materials.join(', ')}</dd>
                  </div>
                )}
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Brand</dt>
                  <dd className="font-medium">{product.brand}</dd>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Category</dt>
                  <dd className="font-medium">{product.category}</dd>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Shipping</dt>
                  <dd className="font-medium"><Link href="/shipping" className="text-[var(--accent)] hover:underline">Confirmed before payment</Link></dd>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Returns</dt>
                  <dd className="font-medium"><Link href="/returns" className="text-[var(--accent)] hover:underline">{product.returnsInfo}</Link></dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Customer Reviews</h2>
            {product.reviewCount > 0 ? (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{product.rating || '5.0'}</span>
                <span className="text-sm opacity-50">({product.reviewCount} reviews)</span>
              </div>
            ) : null}
            <div className="space-y-3 text-sm">
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.slice(0, 3).map((rev) => (
                  <div key={rev.id} className="p-3 rounded-lg" style={{ background: 'var(--surface-elevated)' }}>
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{rev.title}</div>
                      <div className="flex gap-0.5 text-xs" style={{ color: 'var(--accent)' }} aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: rev.rating }, (_, index) => (
                          <Star key={index} size={12} fill="currentColor" aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 opacity-70">{rev.body}</p>
                    <div className="mt-2 text-xs opacity-40">— {rev.author}{rev.verified ? ' · Verified Buyer' : ''}</div>
                  </div>
                ))
              ) : (
                <p className="opacity-50 text-center py-4">No reviews yet. Be the first to share your experience.</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 py-3 glass-panel"
          style={{ borderTop: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{product.title}</div>
              <div className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                {formatUSD(variant?.price || product.price)}
              </div>
            </div>
            <button
              onClick={() => {
                if (!variantAvailable) return;
                add({
                  productId: product.id,
                  variantId: variant?.id || '',
                  variantTitle: variant?.title || 'Default',
                  title: product.title,
                  price: variant?.price || product.price,
                  image: images[0],
                  quantity: 1,
                });
                setCart(true);
              }}
              disabled={!variantAvailable}
              className="shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'var(--accent)', color: '#fff' }}>
              {variantAvailable ? 'Add to Cart' : 'Sold Out'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
