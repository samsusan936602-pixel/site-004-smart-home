import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { products } from '@/lib/data/products';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { sanitizeProductCopy } from '@/lib/catalog/copy';

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id || p.slug === id);
  if (!product) {
    return { title: 'Product not found — Nexus' };
  }
  const description = sanitizeProductCopy(product.description);
  return {
    title: `${product.title} — Nexus`,
    description,
    openGraph: {
      title: `${product.title} — Nexus`,
      description,
      images: product.images.slice(0, 1),
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id || p.slug === id);
  if (!product) notFound();

  const firstAvailIdx = product.variants.findIndex((v) => v.available);
  const variant = product.variants[firstAvailIdx >= 0 ? firstAvailIdx : 0];

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: sanitizeProductCopy(product.description),
    image: product.images,
    sku: product.id,
    brand: { '@type': 'Brand', name: product.brand || product.category },
    offers: {
      '@type': 'Offer',
      price: variant?.price || product.price,
      priceCurrency: 'USD',
      availability: variant?.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <ProductDetailClient product={product} />
    </>
  );
}
