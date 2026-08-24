import { MetadataRoute } from 'next';
import { allProducts } from '@/lib/data/products';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, priority: 1.0, changeFrequency: 'daily' },
    { url: `${baseUrl}/shop`, priority: 0.9, changeFrequency: 'daily' },
    { url: `${baseUrl}/about`, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${baseUrl}/privacy`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/refund`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/terms`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/returns`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/shipping`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/warranty`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/contact`, priority: 0.4, changeFrequency: 'monthly' },
    { url: `${baseUrl}/accessibility`, priority: 0.2, changeFrequency: 'yearly' },
  ];

  const productPages: MetadataRoute.Sitemap = allProducts.map((p) => ({
    url: `${baseUrl}/product/${p.id}`,
    priority: 0.7,
    changeFrequency: 'weekly',
  }));

  return [...staticPages, ...productPages];
}
