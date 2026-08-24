import { products } from "@/lib/data/products";
import { siteConfig } from "@/config/site";
import type {
  CartInput,
  CheckoutQuote,
  ShippingMethod,
} from "@/lib/commerce/types";

export class QuoteError extends Error {
  constructor(
    public readonly code:
      | "EMPTY_CART"
      | "UNKNOWN_PRODUCT"
      | "UNKNOWN_VARIANT"
      | "UNAVAILABLE_VARIANT"
      | "INVALID_QUANTITY"
      | "CART_LIMIT",
    message: string,
    public readonly productId?: string,
  ) {
    super(message);
    this.name = "QuoteError";
  }
}

const productById = new Map(
  products.map((product) => [product.id, product]),
);

export function buildCheckoutQuote(input: {
  items: CartInput[];
  shippingMethod: ShippingMethod;
}): CheckoutQuote {
  if (input.items.length === 0) {
    throw new QuoteError("EMPTY_CART", "Your cart is empty.");
  }
  const unitCount = input.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  if (unitCount > 50) {
    throw new QuoteError(
      "CART_LIMIT",
      "A single order can contain up to 50 items.",
    );
  }

  const lines = input.items.map((item) => {
    if (item.quantity < 1 || item.quantity > 10) {
      throw new QuoteError(
        "INVALID_QUANTITY",
        "Each product quantity must be between 1 and 10.",
        item.productId,
      );
    }
    const product = productById.get(item.productId);
    if (!product) {
      throw new QuoteError(
        "UNKNOWN_PRODUCT",
        "A product in your cart is no longer available.",
        item.productId,
      );
    }
    const variant = item.variantId
      ? product.variants.find(
          (candidate) => candidate.id === item.variantId,
        )
      : product.variants.find(
          (candidate) => candidate.title === item.variantTitle,
        );
    if (!variant) {
      throw new QuoteError(
        "UNKNOWN_VARIANT",
        `${product.title} has an option that is no longer available.`,
        item.productId,
      );
    }
    if (!variant.available) {
      throw new QuoteError(
        "UNAVAILABLE_VARIANT",
        `${product.title} — ${variant.title} is currently unavailable.`,
        item.productId,
      );
    }
    const unitPrice = Math.round(variant.price * 100);
    return {
      productId: product.id,
      variantId: variant.id,
      title: product.title,
      variantTitle: variant.title,
      image: product.images[0],
      unitPrice,
      quantity: item.quantity,
      lineTotal: unitPrice * item.quantity,
    };
  });

  const subtotal = lines.reduce(
    (total, line) => total + line.lineTotal,
    0,
  );
  const shippingRates: Record<ShippingMethod, number> = {
    standard: subtotal > siteConfig.shipping.freeThreshold * 100
      ? 0
      : Math.round(siteConfig.shipping.standardRate * 100),
    expedited: Math.round(siteConfig.shipping.expeditedRate * 100),
    overnight: Math.round(siteConfig.shipping.overnightRate * 100),
  };
  const shipping = shippingRates[input.shippingMethod];

  return {
    lines,
    shippingMethod: input.shippingMethod,
    subtotal,
    shipping,
    tax: null,
    totalBeforeTax: subtotal + shipping,
  };
}
