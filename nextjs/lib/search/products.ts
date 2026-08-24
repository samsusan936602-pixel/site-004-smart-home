import type { Product } from "@/lib/data/products";

export type ProductSort =
  | "featured"
  | "price-low"
  | "price-high"
  | "rating";

const punctuationPattern = /[^\p{L}\p{N}\s]/gu;
const whitespacePattern = /\s+/g;

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(punctuationPattern, " ")
    .replace(whitespacePattern, " ")
    .trim();
}

function scoreProduct(product: Product, query: string): number {
  if (!query) return 1;

  const title = normalizeSearchText(product.title);
  const brand = normalizeSearchText(product.brand);
  const category = normalizeSearchText(
    `${product.category} ${product.categorySlug}`,
  );
  const tags = normalizeSearchText(product.tags.join(" "));
  const description = normalizeSearchText(product.description);

  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (brand.includes(query)) return 40;
  if (category.includes(query)) return 30;
  if (tags.includes(query)) return 20;
  if (description.includes(query)) return 10;
  return 0;
}

export function searchProducts(
  catalog: Product[],
  filters: {
    query: string;
    category?: string;
    sort: ProductSort;
  },
) {
  const normalizedQuery = normalizeSearchText(filters.query);
  const scored = catalog.flatMap((product, catalogIndex) => {
    if (
      filters.category &&
      product.categorySlug !== filters.category
    ) {
      return [];
    }

    const score = scoreProduct(product, normalizedQuery);
    return score > 0 ? [{ product, score, catalogIndex }] : [];
  });

  scored.sort((left, right) => {
    if (filters.sort === "price-low") {
      return left.product.price - right.product.price;
    }
    if (filters.sort === "price-high") {
      return right.product.price - left.product.price;
    }
    if (filters.sort === "rating") {
      return right.product.rating - left.product.rating;
    }
    return right.score - left.score ||
      left.catalogIndex - right.catalogIndex;
  });

  return {
    products: scored.map(({ product }) => product),
    total: scored.length,
    normalizedQuery,
  };
}
