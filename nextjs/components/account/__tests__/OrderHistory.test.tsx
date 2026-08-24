import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CreateOrderInput } from "@/lib/commerce/types";
import { createLocalOrderRepository } from "@/lib/orders/local-repository";
import { OrderProvider } from "@/lib/orders/OrderProvider";
import { OrderHistory } from "@/components/account/OrderHistory";

const orderInput: CreateOrderInput = {
  userId: "7d97b7b5-a3df-4ca8-8798-60e2c5be78c7",
  contact: {
    email: "buyer@example.com",
    fullName: "Buyer Name",
    phone: "+14155550188",
  },
  shippingAddress: {
    line1: "3400 Mission St",
    line2: "",
    city: "San Francisco",
    region: "CA",
    postalCode: "94110",
    country: "US",
  },
  quote: {
    lines: [{
      productId: "product-1",
      variantId: "variant-1",
      title: "Smart Light",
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

describe("OrderHistory", () => {
  it("shows local orders for the signed-in user", async () => {
    await createLocalOrderRepository(window.localStorage).create(orderInput);

    render(
      <OrderProvider mode="local">
        <OrderHistory userId="7d97b7b5-a3df-4ca8-8798-60e2c5be78c7" />
      </OrderProvider>,
    );

    expect(await screen.findByText("Smart Light")).toBeInTheDocument();
    expect(screen.getByText("Awaiting payment")).toBeInTheDocument();
    expect(screen.getByText("$27.94")).toBeInTheDocument();
  });
});
