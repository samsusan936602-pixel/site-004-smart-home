"use client";

import {
  Suspense,
  useDeferredValue,
  useMemo,
  useState,
} from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import {
  searchProducts,
  type ProductSort,
} from "@/lib/search/products";

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
const validSorts = new Set(sortOptions.map((option) => option.value));

function ShopContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "";
  const urlQuery = searchParams.get("q") || "";
  const rawSort = searchParams.get("sort") || "featured";
  const sort = validSorts.has(rawSort as ProductSort)
    ? rawSort as ProductSort
    : "featured";
  const [inputQuery, setInputQuery] = useState(urlQuery);
  const deferredQuery = useDeferredValue(urlQuery);

  const result = useMemo(
    () => searchProducts(allProducts, {
      query: deferredQuery,
      category: activeCat || undefined,
      sort,
    }),
    [activeCat, deferredQuery, sort],
  );

  const activeCategory = categories.find(
    (category) => category.slug === activeCat,
  );
  const title = urlQuery
    ? `Results for “${urlQuery}”`
    : activeCategory?.name || "All Products";
  const description = activeCategory?.description ||
    "Browse our complete collection of smart home accessories.";

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const queryString = next.toString();
    router.replace(
      queryString ? `${pathname}?${queryString}` : pathname,
      { scroll: false },
    );
  }

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-[1400px] px-4 pb-8 pt-8 lg:px-8">
        <RevealOnScroll>
          <nav className="mb-4 text-xs text-[var(--text-muted)] font-mono">
            <Link href="/" className="hover:text-[var(--accent)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--text)]">{title}</span>
          </nav>
          <h1 className="mb-3 font-display text-4xl tracking-tighter text-[var(--text)] lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base text-[var(--text-secondary)]">
            {description}
          </p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-6 lg:px-8">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setParam("q", inputQuery.trim());
          }}
          className="bezel-outer mb-5"
          role="search"
        >
          <div className="bezel-inner flex items-center gap-3 px-4 py-3">
            <Search size={19} className="text-[var(--accent)]" />
            <input
              type="search"
              aria-label="Search products"
              value={inputQuery}
              onChange={(event) => setInputQuery(event.target.value)}
              placeholder="Search products, brands, and categories"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
            />
            {inputQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setInputQuery("");
                  setParam("q", "");
                }}
                className="grid h-9 w-9 place-items-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
              >
                <X size={16} />
              </button>
            ) : null}
            <button type="submit" className="btn-primary px-5 py-2 text-sm">
              Search
            </button>
          </div>
        </form>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setParam("cat", "")}
            className={`px-4 py-2 text-sm font-medium transition-all ${
              !activeCat ? "btn-primary" : "btn-ghost"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category.slug}
              onClick={() => setParam("cat", category.slug)}
              className={`px-4 py-2 text-sm font-medium transition-all ${
                activeCat === category.slug
                  ? "btn-primary"
                  : "btn-ghost"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-8 lg:px-8">
        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="text-sm text-[var(--text-muted)] font-mono"
            aria-live="polite"
          >
            {result.total} products
          </p>
          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="text-sm font-medium text-[var(--text)]"
            >
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setParam("sort", event.target.value)}
              className="input-brand rounded-lg px-4 py-2 text-sm"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-20 lg:px-8">
        {result.products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {result.products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="bezel-outer mx-auto max-w-xl">
            <div className="bezel-inner px-8 py-16 text-center">
              <Search
                size={36}
                className="mx-auto mb-4 text-[var(--accent)]"
              />
              <h2 className="font-display text-2xl text-[var(--text)]">
                No products found
              </h2>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                Try a shorter phrase or clear one of the active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setInputQuery("");
                  router.replace("/shop");
                }}
                className="btn-primary mt-6"
              >
                View All Products
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-28">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-96 rounded-[var(--radius-lg)] skeleton-shimmer"
              />
            ))}
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
