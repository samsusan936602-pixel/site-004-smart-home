"use client";

import {
  FormEvent,
  KeyboardEvent,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { allProducts } from "@/lib/data/products";
import { searchProducts } from "@/lib/search/products";
import { formatUSD } from "@/lib/format";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const deferredQuery = useDeferredValue(query);
  const result = useMemo(
    () => searchProducts(allProducts, {
      query: deferredQuery,
      sort: "featured",
    }),
    [deferredQuery],
  );
  const visibleProducts = deferredQuery
    ? result.products.slice(0, 6)
    : [];

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function goToProduct(index: number) {
    const product = visibleProducts[index];
    if (!product) return;
    onClose();
    router.push(`/product/${product.id}`);
  }

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown" && visibleProducts.length > 0) {
      event.preventDefault();
      setActiveIndex((current) =>
        Math.min(current + 1, visibleProducts.length - 1),
      );
      return;
    }
    if (event.key === "ArrowUp" && visibleProducts.length > 0) {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
      return;
    }
    if (event.key === "Enter" && visibleProducts[activeIndex]) {
      event.preventDefault();
      goToProduct(activeIndex);
    }
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const value = query.trim();
    onClose();
    router.push(value ? `/shop?q=${encodeURIComponent(value)}` : "/shop");
  }

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center p-0 sm:p-6 lg:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            aria-label="Close product search"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="bezel-outer relative h-full w-full sm:h-auto sm:max-w-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="bezel-inner flex h-full flex-col overflow-hidden sm:max-h-[70vh]">
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 border-b border-[var(--border)] p-4 sm:p-5"
              >
                <Search size={20} className="text-[var(--accent)]" />
                <input
                  ref={inputRef}
                  autoFocus
                  role="combobox"
                  aria-label="Search products"
                  aria-controls="product-search-results"
                  aria-expanded={visibleProducts.length > 0}
                  aria-activedescendant={
                    visibleProducts[activeIndex]
                      ? `search-result-${visibleProducts[activeIndex].id}`
                      : undefined
                  }
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleKeys}
                  placeholder="Search products, brands, and categories"
                  className="min-w-0 flex-1 bg-transparent text-base text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    Clear
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <X size={18} />
                </button>
              </form>

              <div className="flex-1 overflow-y-auto p-3 sm:p-4">
                {!deferredQuery ? (
                  <div className="grid min-h-56 place-items-center px-6 text-center">
                    <div>
                      <p className="font-display text-xl text-[var(--text)]">
                        Find the right device
                      </p>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        Search by product, brand, category, or feature.
                      </p>
                    </div>
                  </div>
                ) : visibleProducts.length > 0 ? (
                  <>
                    <p
                      className="px-3 pb-3 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]"
                      aria-live="polite"
                    >
                      {result.total} results found
                    </p>
                    <div
                      id="product-search-results"
                      role="listbox"
                      aria-label="Product search results"
                      className="space-y-1"
                    >
                      {visibleProducts.map((product, index) => (
                        <button
                          type="button"
                          key={product.id}
                          id={`search-result-${product.id}`}
                          role="option"
                          aria-selected={index === activeIndex}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => goToProduct(index)}
                          className={`flex w-full items-center gap-4 rounded-[var(--radius-sm)] p-3 text-left transition-colors ${
                            index === activeIndex
                              ? "search-result-active"
                              : "hover:bg-[var(--surface-elevated)]"
                          }`}
                        >
                          <img
                            src={product.images[0]}
                            alt=""
                            loading="lazy"
                            className="h-16 w-16 rounded-[var(--radius-sm)] object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-[var(--text)]">
                              {product.title}
                            </span>
                            <span className="mt-1 block text-xs text-[var(--text-muted)]">
                              {product.brand} · {product.category}
                            </span>
                          </span>
                          <span className="text-sm font-semibold text-[var(--accent)]">
                            {formatUSD(product.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="submit"
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                    >
                      View all {result.total} results
                      <ArrowRight size={16} />
                    </button>
                  </>
                ) : (
                  <div className="grid min-h-56 place-items-center px-6 text-center">
                    <div>
                      <p className="font-display text-xl text-[var(--text)]">
                        No products found
                      </p>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        Try a product type, brand, or shorter phrase.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
