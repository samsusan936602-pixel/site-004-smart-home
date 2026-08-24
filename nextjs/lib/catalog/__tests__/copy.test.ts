import { describe, expect, it } from "vitest";
import {
  presentProduct,
  sanitizeProductCopy,
} from "@/lib/catalog/copy";
import { products } from "@/lib/data/products";

describe("sanitizeProductCopy", () => {
  it("removes retailer-exclusive promotions and storefront policy boilerplate", () => {
    const result = sanitizeProductCopy(
      "3-Year Warranty + 2 Extra Years Free — Exclusively at jackery.com\n" +
      "A compact power station. Free shipping on orders over $50. " +
      "7-day hassle-free returns.",
    );

    expect(result).toBe("A compact power station.");
  });

  it("removes internal merchandising tags from generated descriptions", () => {
    const result = sanitizeProductCopy(
      "A smart relay. Features: discountable, Product Feed AU, NewLR. " +
      "Free shipping on orders over $50. 7-day hassle-free returns.",
    );

    expect(result).toBe("A smart relay.");
  });

  it("keeps internal feed tags and policy boilerplate out of public product payloads", () => {
    const publicProduct = presentProduct({
      ...products[0],
      description:
        "A smart relay. Features: Product Feed AU, discountable. " +
        "Free shipping on orders over $50. 7-day eligible returns.",
      longDescription:
        "A smart relay. Features: Product Feed AU, Corporate Benefits. " +
        "Free shipping on orders over $50. 7-day eligible returns.",
      tags: [
        "Product Feed AU",
        "discountable",
        "Corporate Benefits",
        "Matter",
      ],
    });

    expect(publicProduct.description).toBe("A smart relay.");
    expect(publicProduct.longDescription).toBe("A smart relay.");
    expect(publicProduct.tags).toEqual(["Matter"]);
  });
});
