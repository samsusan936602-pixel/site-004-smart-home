"use client";

import type { CartItem } from "@/lib/store/cart";
import type { CheckoutQuote } from "@/lib/commerce/types";
import { formatUSD } from "@/lib/format";

export function OrderSummary({
  items,
  quote,
}: {
  items: CartItem[];
  quote: CheckoutQuote | null;
}) {
  const lines = quote?.lines ?? items.map((item) => ({
    productId: item.productId,
    variantId: item.variantId,
    title: item.title,
    variantTitle: item.variantTitle,
    image: item.image,
    unitPrice: Math.round(item.price * 100),
    quantity: item.quantity,
    lineTotal: Math.round(item.price * 100) * item.quantity,
  }));
  const subtotal = quote?.subtotal ?? lines.reduce(
    (total, line) => total + line.lineTotal,
    0,
  );

  return (
    <aside className="bezel-outer h-fit lg:sticky lg:top-32">
      <div className="bezel-inner p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-[var(--text)]">
            Order summary
          </h2>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {lines.reduce((total, line) => total + line.quantity, 0)} items
          </span>
        </div>

        <div className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
          {lines.map((line) => (
            <div
              key={`${line.productId}-${line.variantId || line.variantTitle}`}
              className="flex gap-3"
            >
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-elevated)]">
                <img
                  src={line.image}
                  alt={line.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--bg)] px-1 text-[10px] text-[var(--text)]">
                  {line.quantity}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm text-[var(--text)]">
                  {line.title}
                </p>
                <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                  {line.variantTitle}
                </p>
              </div>
              <p className="text-sm font-medium text-[var(--text)]">
                {formatUSD(line.lineTotal / 100)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5 text-sm">
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Subtotal</span>
            <span>{formatUSD(subtotal / 100)}</span>
          </div>
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Shipping</span>
            <span>
              {quote
                ? quote.shipping === 0
                  ? "Free"
                  : formatUSD(quote.shipping / 100)
                : "Calculated after delivery"}
            </span>
          </div>
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Tax</span>
            <span>Calculated during payment</span>
          </div>
          <div
            className="flex justify-between border-t border-[var(--border)] pt-4 font-semibold text-[var(--text)]"
            aria-live="polite"
          >
            <span>{quote ? "Total before tax" : "Current subtotal"}</span>
            <span className="text-lg text-[var(--accent)]">
              {formatUSD(
                (quote?.totalBeforeTax ?? subtotal) / 100,
              )}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
