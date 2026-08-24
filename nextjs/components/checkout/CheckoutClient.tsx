"use client";

import Link from "next/link";
import { useCart } from "@/lib/store/cart";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export function CheckoutClient() {
  const items = useCart((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-28 text-center">
        <h1 className="font-display text-4xl tracking-tighter text-[var(--text)]">
          Your cart is empty
        </h1>
        <p className="mb-8 mt-4 text-[var(--text-secondary)]">
          Add products before checking out.
        </p>
        <Link href="/shop" className="btn-primary inline-flex">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <CheckoutForm
      initialItems={items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        variantTitle: item.variantTitle,
        quantity: item.quantity,
      }))}
    />
  );
}
