import { NextResponse } from 'next/server';
import { products } from '@/lib/data/products';
import { presentProduct } from '@/lib/catalog/copy';
import { searchProducts, type ProductSort } from '@/lib/search/products';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const sort = searchParams.get('sort') || 'new';
  const category = searchParams.get('category');
  const limit = searchParams.get('limit');
  const query = searchParams.get('q') || '';

  if (id) {
    const product = products.find((p) => p.id === id || p.slug === id);
    if (!product) return NextResponse.json({ product: null }, { status: 404 });
    return NextResponse.json({ product: presentProduct(product) });
  }

  const sortMap: Record<string, ProductSort> = {
    new: 'featured',
    featured: 'featured',
    'price-asc': 'price-low',
    'price-desc': 'price-high',
    rating: 'rating',
  };
  const result = searchProducts(products, {
    query,
    category: category || undefined,
    sort: sortMap[sort] || 'featured',
  });
  const limitedProducts = limit
    ? result.products.slice(0, Number(limit))
    : result.products;

  return NextResponse.json({
    products: limitedProducts.map(presentProduct),
    total: result.total,
    query: result.normalizedQuery,
  });
}
