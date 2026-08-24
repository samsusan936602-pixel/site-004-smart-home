import { describe, expect, it } from "vitest";
import { migrateCartState } from "@/lib/store/cart";

describe("cart persistence migration", () => {
  it("preserves legacy variant titles and marks IDs for reconciliation", () => {
    const migrated = migrateCartState({
      items: [{
        productId: "product-1",
        title: "Product",
        price: 19.99,
        image: "https://cdn.shopify.com/example.jpg",
        qty: 2,
        variant: "Black",
      }],
    }, 1);
    expect(migrated.items[0]).toMatchObject({
      variantId: "",
      variantTitle: "Black",
      quantity: 2,
    });
  });

  it("caps quantity at ten", () => {
    const migrated = migrateCartState({
      items: [{
        productId: "product-1",
        variantId: "variant-1",
        variantTitle: "Black",
        title: "Product",
        price: 19.99,
        image: "https://cdn.shopify.com/example.jpg",
        quantity: 40,
      }],
    }, 2);
    expect(migrated.items[0]?.quantity).toBe(10);
  });
});
