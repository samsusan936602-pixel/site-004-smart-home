import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import {
  buildCheckoutQuote,
  QuoteError,
} from "@/lib/commerce/quote";

describe("buildCheckoutQuote", () => {
  const product = products.find((item) =>
    item.variants.some((variant) => variant.available),
  )!;
  const variant = product.variants.find((item) => item.available)!;

  it("uses catalog prices instead of client values", () => {
    const quote = buildCheckoutQuote({
      items: [{
        productId: product.id,
        variantId: variant.id,
        variantTitle: variant.title,
        quantity: 2,
      }],
      shippingMethod: "standard",
    });
    expect(quote.lines[0]?.unitPrice).toBe(
      Math.round(variant.price * 100),
    );
  });

  it("matches a legacy empty variant ID by exact title", () => {
    const quote = buildCheckoutQuote({
      items: [{
        productId: product.id,
        variantId: "",
        variantTitle: variant.title,
        quantity: 1,
      }],
      shippingMethod: "standard",
    });
    expect(quote.lines[0]?.variantId).toBe(variant.id);
  });

  it("rejects missing variants", () => {
    expect(() => buildCheckoutQuote({
      items: [{
        productId: product.id,
        variantId: "missing",
        variantTitle: "Missing",
        quantity: 1,
      }],
      shippingMethod: "standard",
    })).toThrow(QuoteError);
  });
});
