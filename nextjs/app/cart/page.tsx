"use client";

import Link from "next/link";
import {
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

export default function CartPage() {
  const items = useCart((state) => state.items);
  const remove = useCart((state) => state.remove);
  const updateQty = useCart((state) => state.updateQty);
  const total = cartTotal(items);

  return (
    <main className="commerce-shell min-h-[calc(100vh-7rem)]">
      <div className="mx-auto max-w-6xl px-4 py-14 lg:px-8 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Your selection
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tighter sm:text-5xl">
          Shopping cart
        </h1>

        {items.length === 0 ? (
          <div className="bezel-outer mx-auto mt-10 max-w-2xl">
            <div className="bezel-inner grid min-h-80 place-items-center p-8 text-center">
              <div>
                <ShoppingBag
                  size={34}
                  className="mx-auto text-[var(--text-muted)]"
                />
                <p className="mt-5 text-[var(--text-secondary)]">
                  Your cart is empty.
                </p>
                <Link href="/shop" className="btn-primary mt-6 inline-flex">
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-4">
              {items.map((item) => {
                const variantKey = item.variantId || item.variantTitle;
                return (
                  <article
                    key={`${item.productId}-${variantKey}`}
                    className="bezel-outer"
                  >
                    <div className="bezel-inner flex gap-4 p-4 sm:gap-6 sm:p-5">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-24 w-24 rounded-[var(--radius-md)] bg-[var(--surface-elevated)] object-cover sm:h-32 sm:w-32"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${item.productId}`}
                              className="line-clamp-2 text-sm font-medium hover:text-[var(--accent)] sm:text-base"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {item.variantTitle}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.productId, variantKey)}
                            aria-label={`Remove ${item.title}`}
                            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--danger)]"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center rounded-full border border-[var(--border)]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(
                                  item.productId,
                                  variantKey,
                                  item.quantity - 1,
                                )
                              }
                              aria-label={`Decrease ${item.title} quantity`}
                              className="grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--surface-elevated)]"
                            >
                              <Minus size={14} />
                            </button>
                            <span
                              className="w-8 text-center text-sm"
                              aria-live="polite"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= 10}
                              onClick={() =>
                                updateQty(
                                  item.productId,
                                  variantKey,
                                  item.quantity + 1,
                                )
                              }
                              aria-label={`Increase ${item.title} quantity`}
                              className="grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--surface-elevated)] disabled:opacity-35"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-semibold text-[var(--accent)]">
                            {formatUSD(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="bezel-outer lg:sticky lg:top-32">
              <div className="bezel-inner p-6">
                <h2 className="font-display text-xl">Order summary</h2>
                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <dt>Subtotal</dt>
                    <dd>{formatUSD(total)}</dd>
                  </div>
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <dt>Shipping</dt>
                    <dd>Calculated at checkout</dd>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border)] pt-4 text-base font-semibold">
                    <dt>Current subtotal</dt>
                    <dd className="text-[var(--accent)]">
                      {formatUSD(total)}
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/checkout"
                  className="btn-primary mt-6 block py-3.5 text-center"
                >
                  Checkout
                </Link>
                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
                  <ShieldCheck size={15} />
                  Total is verified during checkout
                </div>
                <Link
                  href="/shop"
                  className="mt-5 block text-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Continue shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
