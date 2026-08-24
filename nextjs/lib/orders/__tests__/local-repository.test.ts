import { describe, expect, it } from "vitest";
import type { CreateOrderInput } from "@/lib/commerce/types";
import { createLocalOrderRepository } from "@/lib/orders/local-repository";

const validOrderInput: CreateOrderInput = {
  userId: null,
  contact: {
    email: "buyer@example.com",
    fullName: "Buyer Name",
    phone: "+14155550188",
  },
  shippingAddress: {
    line1: "3400 Mission St",
    line2: "Suite 400",
    city: "San Francisco",
    region: "CA",
    postalCode: "94110",
    country: "US",
  },
  quote: {
    lines: [{
      productId: "product-1",
      variantId: "variant-1",
      title: "Product",
      variantTitle: "Default",
      image: "https://cdn.shopify.com/example.jpg",
      unitPrice: 1999,
      quantity: 1,
      lineTotal: 1999,
    }],
    shippingMethod: "standard",
    subtotal: 1999,
    shipping: 795,
    tax: null,
    totalBeforeTax: 2794,
  },
};

describe("LocalOrderRepository", () => {
  it("creates only awaiting-payment orders", async () => {
    const repository = createLocalOrderRepository(window.localStorage);
    const order = await repository.create(validOrderInput);
    expect(order.status).toBe("awaiting_payment");
    expect(order.paymentReference).toBeNull();
  });

  it("requires the access token for guest lookup", async () => {
    const repository = createLocalOrderRepository(window.localStorage);
    const order = await repository.create(validOrderInput);
    expect(await repository.getById(order.id, "wrong")).toBeNull();
    expect(await repository.getById(order.id, order.accessToken))
      .toEqual(order);
  });
});
