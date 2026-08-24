import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import {
  normalizeSearchText,
  searchProducts,
} from "@/lib/search/products";

describe("product search", () => {
  it("normalizes case, accents, and punctuation", () => {
    expect(normalizeSearchText("  LÍFX!!!  ")).toBe("lifx");
  });

  it("combines query and category filters", () => {
    const result = searchProducts(products, {
      query: "smart",
      category: "lighting",
      sort: "featured",
    });
    expect(result.products.length).toBeGreaterThan(0);
    expect(result.products.every((product) =>
      product.categorySlug === "lighting",
    )).toBe(true);
  });

  it("ranks title matches before description-only matches", () => {
    const result = searchProducts(products, {
      query: "solar",
      sort: "featured",
    });
    expect(result.products[0]?.title.toLowerCase()).toContain("solar");
  });

  it("sorts without mutating the catalog", () => {
    const originalFirst = products[0]?.id;
    const result = searchProducts(products, {
      query: "",
      sort: "price-low",
    });
    expect(result.products[0]!.price).toBeLessThanOrEqual(
      result.products.at(-1)!.price,
    );
    expect(products[0]?.id).toBe(originalFirst);
  });
});
