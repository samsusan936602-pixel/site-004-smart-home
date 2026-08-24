import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CreateOrderInput } from "@/lib/commerce/types";
import { createLocalOrderRepository } from "@/lib/orders/local-repository";
import { OrderProvider } from "@/lib/orders/OrderProvider";
import { OrderResult } from "@/components/checkout/OrderResult";

const orderInput: CreateOrderInput = {
  userId: null,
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

describe("OrderResult", () => {
  it("shows an awaiting-payment result without claiming payment", async () => {
    const repository = createLocalOrderRepository(window.localStorage);
    const order = await repository.create(orderInput);

    render(
      <OrderProvider mode="local">
        <OrderResult orderId={order.id} accessToken={order.accessToken} />
      </OrderProvider>,
    );

    expect(await screen.findByRole("heading", { name: /order created/i }))
      .toBeInTheDocument();
    expect(screen.getByText("Awaiting payment")).toBeInTheDocument();
    expect(screen.getByText(
      /payment is still required before fulfillment can begin/i,
    )).toBeInTheDocument();
    expect(screen.queryByText(/payment successful/i)).not.toBeInTheDocument();
  });
});
