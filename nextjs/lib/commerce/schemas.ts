import { z } from "zod";

export const checkoutContactSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
});

export const shippingAddressSchema = z.object({
  line1: z.string().trim().min(3, "Enter a street address").max(120),
  line2: z.string().trim().max(120),
  city: z.string().trim().min(2, "Enter a city").max(80),
  region: z.string().trim().min(2, "Enter a state or region").max(80),
  postalCode: z.string().trim().min(3, "Enter a postal code").max(20),
  country: z.literal("US", {
    error: "Shipping is currently available to U.S. addresses only",
  }),
});

export const cartInputSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string(),
  variantTitle: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
});

const quoteLineSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  title: z.string(),
  variantTitle: z.string(),
  image: z.string().url(),
  unitPrice: z.number().int().nonnegative(),
  quantity: z.number().int().min(1).max(10),
  lineTotal: z.number().int().nonnegative(),
});

export const orderSchema = z.object({
  id: z.string().uuid(),
  accessToken: z.string().uuid(),
  userId: z.string().uuid().nullable(),
  status: z.enum([
    "awaiting_payment",
    "paid",
    "payment_failed",
    "cancelled",
  ]),
  contact: checkoutContactSchema,
  shippingAddress: shippingAddressSchema,
  shippingMethod: z.enum(["standard", "expedited", "overnight"]),
  lines: z.array(quoteLineSchema).min(1),
  subtotal: z.number().int().nonnegative(),
  shipping: z.number().int().nonnegative(),
  tax: z.number().int().nonnegative().nullable(),
  totalBeforeTax: z.number().int().nonnegative(),
  paymentReference: z.string().nullable(),
  createdAt: z.string().datetime(),
}).superRefine((order, context) => {
  if (order.status === "paid" && !order.paymentReference) {
    context.addIssue({
      code: "custom",
      path: ["paymentReference"],
      message: "Paid orders require a payment reference",
    });
  }
});

export const storedAuthSchema = z.object({
  version: z.literal(1),
  accounts: z.array(z.object({
    id: z.string().uuid(),
    fullName: z.string(),
    email: z.string().email(),
    salt: z.string(),
    digest: z.string(),
    createdAt: z.string().datetime(),
  })),
  session: z.object({
    userId: z.string().uuid(),
    createdAt: z.string().datetime(),
    expiresAt: z.string().datetime(),
  }).nullable(),
});

export const storedOrdersSchema = z.object({
  version: z.literal(1),
  orders: z.array(orderSchema),
});
