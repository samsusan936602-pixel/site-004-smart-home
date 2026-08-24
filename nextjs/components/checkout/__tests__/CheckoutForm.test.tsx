import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { products } from "@/lib/data/products";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { OrderProvider } from "@/lib/orders/OrderProvider";
import type { CommerceMode } from "@/lib/commerce/config";
import { buildCheckoutQuote } from "@/lib/commerce/quote";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

const product = products.find((item) =>
  item.variants.some((variant) => variant.available),
)!;
const variant = product.variants.find((item) => item.available)!;
const validCartItems = [{
  productId: product.id,
  variantId: variant.id,
  variantTitle: variant.title,
  quantity: 1,
}];

function renderCheckout(mode: CommerceMode) {
  return render(
    <ToastProvider>
      <AuthProvider>
        <OrderProvider mode={mode}>
          <CheckoutForm initialItems={validCartItems} />
        </OrderProvider>
      </AuthProvider>
    </ToastProvider>,
  );
}

async function enterContact(user: ReturnType<typeof userEvent.setup>) {
  fireEvent.change(screen.getByLabelText(/^email$/i), {
    target: { value: "buyer@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: "Nexus Buyer" },
  });
  fireEvent.change(screen.getByLabelText(/phone/i), {
    target: { value: "4155550100" },
  });
  await user.click(
    screen.getByRole("button", { name: /continue to delivery/i }),
  );
}

function enterDelivery() {
  fireEvent.change(screen.getByLabelText(/address line 1/i), {
    target: { value: "100 Market St" },
  });
  fireEvent.change(screen.getByLabelText(/^city$/i), {
    target: { value: "San Francisco" },
  });
  fireEvent.change(screen.getByLabelText(/state or region/i), {
    target: { value: "CA" },
  });
  fireEvent.change(screen.getByLabelText(/postal code/i), {
    target: { value: "94105" },
  });
}

describe("CheckoutForm", () => {
  it("shows a privacy notice before contact details are entered", () => {
    renderCheckout("local");

    expect(screen.getByText(/privacy notice at collection/i))
      .toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /privacy policy/i }),
    ).toHaveAttribute("href", "/privacy");
  });

  it("validates contact fields before delivery", async () => {
    const user = userEvent.setup();
    renderCheckout("local");

    await user.click(
      screen.getByRole("button", { name: /continue to delivery/i }),
    );
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /contact/i }),
    ).toBeInTheDocument();
  });

  it("does not render payment credential fields", () => {
    renderCheckout("local");
    expect(screen.queryByLabelText(/card number/i))
      .not.toBeInTheDocument();
    expect(screen.queryByLabelText(/security code/i))
      .not.toBeInTheDocument();
  });

  it("limits checkout delivery to United States addresses", async () => {
    const user = userEvent.setup();
    renderCheckout("local");

    await enterContact(user);

    const country = screen.getByLabelText(/country/i);
    expect(country).toHaveValue("US");
    expect(country.querySelectorAll("option")).toHaveLength(1);
  });

  it("requires policy acknowledgement before order creation", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        quote: buildCheckoutQuote({
          items: validCartItems,
          shippingMethod: "standard",
        }),
      }),
    }));
    renderCheckout("local");

    await enterContact(user);
    enterDelivery();
    await user.click(screen.getByRole("button", { name: /review order/i }));

    const createOrder = await screen.findByRole("button", {
      name: /create order/i,
    });
    expect(createOrder).toBeDisabled();
    expect(screen.getByRole("link", { name: /return policy/i }))
      .toHaveAttribute("href", "/returns");
    expect(screen.getByRole("link", { name: /shipping policy/i }))
      .toHaveAttribute("href", "/shipping");
    expect(
      screen.getByText((_, element) =>
        element?.tagName === "P" &&
        Boolean(
          element.textContent?.includes(
            "Eligible returns must be requested within 7 calendar days",
          ) &&
          element.textContent?.includes("$7.95 return-shipping charge"),
        ),
      ),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("checkbox", { name: /reviewed and agree/i }),
    );
    expect(createOrder).toBeEnabled();
  });

  it("blocks final submission when commerce is disabled", async () => {
    renderCheckout("disabled");
    expect(await screen.findByText(
      "Checkout is temporarily unavailable.",
    )).toBeInTheDocument();
  });
});
