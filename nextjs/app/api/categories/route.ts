import { NextResponse } from 'next/server';
import { products } from '@/lib/data/products';
import { categories } from '@/config/site';

export async function GET() {
  const catMap = new Map<string, { slug: string; name: string; count: number; description: string }>();
  for (const cat of categories) {
    catMap.set(cat.slug, { slug: cat.slug, name: cat.name, count: 0, description: cat.description });
  }
  for (const p of products) {
    const existing = catMap.get(p.categorySlug);
    if (existing) existing.count++;
  }
  return NextResponse.json({ categories: [...catMap.values()] });
}
