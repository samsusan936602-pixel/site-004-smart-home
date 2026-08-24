import { describe, expect, it } from "vitest";
import { allProducts } from "@/lib/data/products";

const categorySlugs = [
  "lighting",
  "plugs",
  "sensors",
  "security",
  "hubs",
  "chargers",
] as const;

describe("product catalog invariants", () => {
  it("keeps 20 products in each of the six categories", () => {
    expect(allProducts).toHaveLength(120);

    for (const categorySlug of categorySlugs) {
      expect(
        allProducts.filter(
          (product) => product.categorySlug === categorySlug,
        ),
      ).toHaveLength(20);
    }
  });

  it("uses unique Shopify CDN images with no missing product images", () => {
    const images = allProducts.flatMap((product) => product.images);
    const primaryImages = allProducts.map((product) => product.images[0]);

    expect(allProducts.every((product) => product.images.length > 0)).toBe(true);
    expect(
      images.every((image) => image.startsWith("https://cdn.shopify.com/")),
    ).toBe(true);
    expect(new Set(images).size).toBe(images.length);
    expect(new Set(primaryImages).size).toBe(primaryImages.length);
  });

  it("keeps product, variant, price, and policy data internally valid", () => {
    const productIds = allProducts.map((product) => product.id);
    const variantIds = allProducts.flatMap((product) =>
      product.variants.map((variant) => variant.id),
    );

    expect(new Set(productIds).size).toBe(productIds.length);
    expect(new Set(variantIds).size).toBe(variantIds.length);
    expect(allProducts.every((product) => product.title.trim().length > 0))
      .toBe(true);
    expect(allProducts.every((product) => product.price > 0)).toBe(true);
    expect(
      allProducts.every(
        (product) =>
          product.variants.length > 0 &&
          product.variants.every((variant) => variant.price > 0),
      ),
    ).toBe(true);
    expect(
      allProducts.every(
        (product) =>
          product.shippingInfo ===
            "Shipping estimate confirmed before payment" &&
          product.returnsInfo === "7-day returns",
      ),
    ).toBe(true);
  });
});
