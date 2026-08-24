# Nexus Commerce Completion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete real catalog search plus provider-ready local registration, login, account, checkout, and awaiting-payment order flows without collecting payment credentials or connecting external services.

**Architecture:** Keep catalog search and quote calculation in pure shared modules, expose the quote through a server Route Handler, and isolate local authentication, orders, and payment behavior behind stable adapters. Interactive UI lives in small client boundaries while existing catalog and layout data remain unchanged; future live providers replace adapters rather than page components.

**Tech Stack:** Next.js 15.5, React 19, TypeScript, Tailwind CSS v4, Zustand 5, Framer Motion 11, Zod, Vitest, Testing Library, Playwright.

---

## Approved Product Decisions

- Search is real and runs against all 120 existing products.
- Registration and login use a versioned local adapter.
- Local authentication never stores plaintext passwords.
- Guest checkout remains available.
- Local checkout collects contact and delivery details but never card or wallet credentials.
- Local orders are created with `awaiting_payment`; the UI never claims that they are paid.
- A production build without a live provider blocks final checkout with `Checkout is temporarily unavailable.`
- No rendered page contains demo, test, staging, “Available at launch,” or payment-not-connected language.
- Existing Nexus visual language, product data, product images, home-page structure, footer payment marks, and legal pages remain intact.

## Repository Note

`D:\site-factory\sites\site-004-smart-home\nextjs` does not currently contain a `.git` directory. Every task includes a commit command because the execution workflow expects small checkpoints. Before implementation, either:

1. receive approval to initialize Git and create a baseline commit, or
2. skip only the commit steps while retaining every test and verification step.

Do not initialize Git implicitly.

## File Map

### Test and Tooling

- Create `.gitignore` — Next.js, test, and environment exclusions.
- Modify `package.json` — test scripts and dependencies.
- Create `vitest.config.ts` — jsdom, aliases, and setup.
- Create `vitest.setup.ts` — DOM matchers, Web Crypto, storage cleanup.
- Create `playwright.config.ts` — desktop/mobile projects and local server.
- Create `tests/fixtures/commerce.ts` — canonical catalog-backed fixtures.
- Create `tests/e2e/commerce.spec.ts` — complete customer journeys.
- Create `tests/e2e/helpers/checkout.ts` — exact shared checkout actions.

### Shared Commerce Domain

- Create `lib/commerce/types.ts` — cart, checkout, quote, order, adapter types.
- Create `lib/commerce/schemas.ts` — runtime validation for forms and stored payloads.
- Create `lib/commerce/quote.ts` — authoritative product/variant lookup and shipping totals.
- Create `lib/commerce/config.ts` — local/live/disabled capability resolution.
- Create `lib/commerce/__tests__/quote.test.ts`.
- Create `lib/commerce/__tests__/schemas.test.ts`.

### Search

- Create `lib/search/products.ts` — normalization, indexing, ranking, filtering, sorting.
- Create `lib/search/__tests__/products.test.ts`.
- Create `components/search/SearchDialog.tsx`.
- Create `components/search/__tests__/SearchDialog.test.tsx`.
- Modify `lib/api/client.ts` — support `q`.
- Modify `app/api/products/route.ts` — shared query behavior.
- Modify `app/shop/page.tsx` — URL-driven query/category/sort.
- Modify `components/layout/Header.tsx` — Search and Account actions.
- Modify `lib/store/ui.ts` — search open state.

### Authentication and Account

- Create `lib/auth/types.ts`.
- Create `lib/auth/crypto.ts` — PBKDF2 digest helpers.
- Create `lib/auth/local-adapter.ts`.
- Create `lib/auth/AuthProvider.tsx`.
- Create `lib/auth/__tests__/local-adapter.test.ts`.
- Create `components/account/AuthShell.tsx`.
- Create `components/account/LoginForm.tsx`.
- Create `components/account/RegisterForm.tsx`.
- Create `components/account/AccountDashboard.tsx`.
- Create `components/account/__tests__/auth-forms.test.tsx`.
- Create `app/account/login/page.tsx`.
- Create `app/account/register/page.tsx`.
- Create `app/account/page.tsx`.
- Modify `app/layout.tsx` — mount `AuthProvider`.

### Cart, Orders, and Checkout

- Modify `lib/store/cart.ts` — variant IDs and persisted schema migration.
- Modify `components/product/ProductCard.tsx` — add stable variant ID.
- Modify `components/product/ProductDetailClient.tsx` — add stable variant ID.
- Modify `components/cart/CartDrawer.tsx` — surface stale-item recovery.
- Modify `app/cart/page.tsx` — use the same cart item contract and visual system.
- Create `app/api/checkout/quote/route.ts`.
- Create `lib/orders/local-repository.ts`.
- Create `lib/orders/__tests__/local-repository.test.ts`.
- Create `lib/payments/local-adapter.ts`.
- Create `lib/payments/__tests__/local-adapter.test.ts`.
- Create `lib/orders/OrderProvider.tsx`.
- Create `components/checkout/CheckoutClient.tsx`.
- Create `components/checkout/CheckoutForm.tsx`.
- Create `components/checkout/OrderSummary.tsx`.
- Create `components/checkout/__tests__/CheckoutForm.test.tsx`.
- Replace `app/checkout/page.tsx`.
- Create `app/checkout/result/[id]/page.tsx`.
- Create `components/checkout/OrderResult.tsx`.

### Visual and QA

- Modify `app/globals.css` — authentication, search, checkout, error, and status classes using existing tokens.
- Modify `components/ui/input.tsx` — label/error-compatible field styling.
- Modify `components/ui/Toast.tsx` — accessible live-region behavior.
- Create `scripts/check-prohibited-copy.mjs`.

---

### Task 1: Establish the Test Harness and Runtime Dependencies

**Files:**

- Create: `.gitignore`
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `playwright.config.ts`

- [ ] **Step 1: Add the test and validation packages**

Run:

```powershell
npm install zod
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test
```

Expected: `package.json` and `package-lock.json` contain the new packages, with no peer dependency failure.

- [ ] **Step 2: Add deterministic scripts to `package.json`**

Set the scripts object to include:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "check:copy": "node scripts/check-prohibited-copy.mjs",
  "verify": "npm run typecheck && npm run lint && npm run test && npm run check:copy && npm run build"
}
```

- [ ] **Step 3: Create `vitest.config.ts`**

```ts
import path from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/__tests__/**/*.test.{ts,tsx}"],
    restoreMocks: true,
  },
});
```

- [ ] **Step 4: Create `vitest.setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
import { webcrypto } from "node:crypto";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

Object.defineProperty(globalThis, "crypto", {
  configurable: true,
  value: webcrypto,
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});
```

- [ ] **Step 5: Create `playwright.config.ts`**

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:3022",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 13"] } },
  ],
  webServer: {
    command: "npm run dev -- -p 3022",
    url: "http://127.0.0.1:3022",
    reuseExistingServer: false,
  },
});
```

- [ ] **Step 6: Create `.gitignore`**

```gitignore
.next/
node_modules/
coverage/
playwright-report/
test-results/
.env
.env.local
.env.*.local
*.log
```

- [ ] **Step 7: Verify the empty harness**

Run:

```powershell
npm run typecheck
npm run test -- --passWithNoTests
```

Expected: type checking passes and Vitest exits successfully with no tests.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add .gitignore package.json package-lock.json vitest.config.ts vitest.setup.ts playwright.config.ts
git commit -m "test: add commerce test harness"
```

---

### Task 2: Define Commerce Types, Validation, and Runtime Mode

**Files:**

- Create: `lib/commerce/types.ts`
- Create: `lib/commerce/schemas.ts`
- Create: `lib/commerce/config.ts`
- Create: `lib/commerce/__tests__/schemas.test.ts`
- Create: `tests/fixtures/commerce.ts`

- [ ] **Step 1: Write failing schema tests**

Create `lib/commerce/__tests__/schemas.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
  checkoutContactSchema,
  shippingAddressSchema,
  storedAuthSchema,
  storedOrdersSchema,
} from "@/lib/commerce/schemas";

describe("commerce schemas", () => {
  it("rejects invalid checkout contact data", () => {
    const result = checkoutContactSchema.safeParse({
      email: "not-an-email",
      fullName: "",
      phone: "12",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a complete US shipping address", () => {
    const result = shippingAddressSchema.safeParse({
      line1: "3400 Mission St",
      line2: "Suite 400",
      city: "San Francisco",
      region: "CA",
      postalCode: "94110",
      country: "US",
    });
    expect(result.success).toBe(true);
  });

  it("rejects stored auth with the wrong schema version", () => {
    expect(
      storedAuthSchema.safeParse({
        version: 99,
        accounts: [],
        session: null,
      }).success,
    ).toBe(false);
  });

  it("rejects an order with a paid status and no payment reference", () => {
    const result = storedOrdersSchema.safeParse({
      version: 1,
      orders: [{
        id: crypto.randomUUID(),
        accessToken: crypto.randomUUID(),
        userId: null,
        status: "paid",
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
        shippingMethod: "standard",
        lines: [],
        subtotal: 0,
        shipping: 0,
        tax: null,
        totalBeforeTax: 0,
        paymentReference: null,
        createdAt: new Date().toISOString(),
      }],
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run the tests and verify they fail**

Run:

```powershell
npx vitest run lib/commerce/__tests__/schemas.test.ts
```

Expected: FAIL because `lib/commerce/schemas.ts` does not exist.

- [ ] **Step 3: Create `lib/commerce/types.ts`**

```ts
export type SortOption = "featured" | "price-low" | "price-high" | "rating";
export type ShippingMethod = "standard" | "expedited" | "overnight";
export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "payment_failed"
  | "cancelled";

export interface CartInput {
  productId: string;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface CheckoutContact {
  email: string;
  fullName: string;
  phone: string;
}

export interface ShippingAddress {
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface QuoteLine {
  productId: string;
  variantId: string;
  title: string;
  variantTitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface CheckoutQuote {
  lines: QuoteLine[];
  shippingMethod: ShippingMethod;
  subtotal: number;
  shipping: number;
  tax: null;
  totalBeforeTax: number;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
}

export interface AuthSession {
  user: AuthUser;
  createdAt: string;
  expiresAt: string;
}

export interface SignUpInput {
  fullName: string;
  email: string;
  password: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface Order {
  id: string;
  accessToken: string;
  userId: string | null;
  status: OrderStatus;
  contact: CheckoutContact;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethod;
  lines: QuoteLine[];
  subtotal: number;
  shipping: number;
  tax: number | null;
  totalBeforeTax: number;
  paymentReference: string | null;
  createdAt: string;
}

export interface CreateOrderInput {
  userId: string | null;
  contact: CheckoutContact;
  shippingAddress: ShippingAddress;
  quote: CheckoutQuote;
}

export interface PaymentCapabilities {
  configured: boolean;
  methods: string[];
}

export interface PaymentStartResult {
  orderStatus: OrderStatus;
  paymentReference: string | null;
}

export interface AuthAdapter {
  signUp(input: SignUpInput): Promise<AuthSession>;
  signIn(input: SignInInput): Promise<AuthSession>;
  signOut(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
}

export interface OrderRepository {
  create(input: CreateOrderInput): Promise<Order>;
  getById(id: string, accessToken: string): Promise<Order | null>;
  listByUser(userId: string): Promise<Order[]>;
}

export interface PaymentAdapter {
  getCapabilities(): Promise<PaymentCapabilities>;
  start(order: Order): Promise<PaymentStartResult>;
  getStatus(reference: string): Promise<OrderStatus>;
}
```

- [ ] **Step 4: Create `lib/commerce/schemas.ts`**

```ts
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
  country: z.string().trim().length(2),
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
  lines: z.array(quoteLineSchema),
  subtotal: z.number().int().nonnegative(),
  shipping: z.number().int().nonnegative(),
  tax: z.number().int().nonnegative().nullable(),
  totalBeforeTax: z.number().int().nonnegative(),
  paymentReference: z.string().nullable(),
  createdAt: z.string().datetime(),
}).superRefine((order, context) => {
  if (order.status === "paid" && !order.paymentReference) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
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
```

- [ ] **Step 5: Create `lib/commerce/config.ts`**

```ts
export type CommerceMode = "local" | "live" | "disabled";

export function getCommerceMode(): CommerceMode {
  if (process.env.NODE_ENV !== "production") return "local";
  return process.env.NEXT_PUBLIC_COMMERCE_MODE === "live"
    ? "live"
    : "disabled";
}
```

This deliberately disables order submission in production until a live adapter is connected. Local flows remain available under `next dev`.

- [ ] **Step 6: Create canonical test fixtures**

Create `tests/fixtures/commerce.ts`:

```ts
import { products } from "@/lib/data/products";
import type {
  CartInput,
  CheckoutQuote,
  CreateOrderInput,
  Order,
} from "@/lib/commerce/types";

export const fixtureProduct = products.find((product) =>
  product.variants.some((variant) => variant.available),
)!;
export const fixtureVariant = fixtureProduct.variants.find(
  (variant) => variant.available,
)!;
const fixtureUnitPrice = Math.round(fixtureVariant.price * 100);

export const validCartItems: CartInput[] = [{
  productId: fixtureProduct.id,
  variantId: fixtureVariant.id,
  variantTitle: fixtureVariant.title,
  quantity: 1,
}];

export const validQuote: CheckoutQuote = {
  lines: [{
    productId: fixtureProduct.id,
    variantId: fixtureVariant.id,
    title: fixtureProduct.title,
    variantTitle: fixtureVariant.title,
    image: fixtureProduct.images[0]!,
    unitPrice: fixtureUnitPrice,
    quantity: 1,
    lineTotal: fixtureUnitPrice,
  }],
  shippingMethod: "standard",
  subtotal: fixtureUnitPrice,
  shipping: 0,
  tax: null,
  totalBeforeTax: fixtureUnitPrice,
};

export const validOrderInput: CreateOrderInput = {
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
  quote: validQuote,
};

export const awaitingPaymentOrder: Order = {
  id: "00000000-0000-4000-8000-000000000001",
  accessToken: "00000000-0000-4000-8000-000000000002",
  userId: null,
  status: "awaiting_payment",
  contact: validOrderInput.contact,
  shippingAddress: validOrderInput.shippingAddress,
  shippingMethod: validQuote.shippingMethod,
  lines: validQuote.lines,
  subtotal: validQuote.subtotal,
  shipping: validQuote.shipping,
  tax: null,
  totalBeforeTax: validQuote.totalBeforeTax,
  paymentReference: null,
  createdAt: "2026-07-27T08:00:00.000Z",
};
```

- [ ] **Step 7: Run the tests**

Run:

```powershell
npx vitest run lib/commerce/__tests__/schemas.test.ts
npm run typecheck
```

Expected: all schema tests pass and TypeScript reports no error.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add lib/commerce tests/fixtures/commerce.ts package.json package-lock.json
git commit -m "feat: define provider-ready commerce domain"
```

---

### Task 3: Implement Catalog Search and Product API Querying

**Files:**

- Create: `lib/search/products.ts`
- Create: `lib/search/__tests__/products.test.ts`
- Modify: `app/api/products/route.ts`
- Modify: `lib/api/client.ts`
- Modify: `lib/api/types.ts`

- [ ] **Step 1: Write failing search tests**

Create `lib/search/__tests__/products.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import { searchProducts } from "@/lib/search/products";

describe("searchProducts", () => {
  it("normalizes case and punctuation", () => {
    const result = searchProducts(products, {
      query: "LIFX!!!",
      sort: "featured",
    });
    expect(result.products.length).toBeGreaterThan(0);
    expect(result.products.every((product) =>
      `${product.title} ${product.brand}`.toLowerCase().includes("lifx"),
    )).toBe(true);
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

  it("ranks a title-prefix match before a description-only match", () => {
    const result = searchProducts(products, {
      query: "solar",
      sort: "featured",
    });
    expect(result.products[0]?.title.toLowerCase()).toContain("solar");
  });

  it("sorts price without mutating the catalog", () => {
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
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run lib/search/__tests__/products.test.ts
```

Expected: FAIL because `lib/search/products.ts` does not exist.

- [ ] **Step 3: Create `lib/search/products.ts`**

```ts
import type { Product } from "@/lib/api/types";
import type { SortOption } from "@/lib/commerce/types";

const punctuationPattern = /[^\p{L}\p{N}\s]/gu;
const whitespacePattern = /\s+/g;

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(punctuationPattern, " ")
    .replace(whitespacePattern, " ")
    .trim();
}

function scoreProduct(product: Product, query: string): number {
  if (!query) return 1;
  const title = normalizeSearchText(product.title);
  const brand = normalizeSearchText(product.brand);
  const category = normalizeSearchText(
    `${product.category} ${product.categorySlug}`,
  );
  const tags = normalizeSearchText(product.tags.join(" "));
  const description = normalizeSearchText(product.description);

  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (brand.includes(query)) return 40;
  if (category.includes(query)) return 30;
  if (tags.includes(query)) return 20;
  if (description.includes(query)) return 10;
  return 0;
}

export function searchProducts(
  catalog: Product[],
  filters: {
    query: string;
    category?: string;
    sort: SortOption;
  },
) {
  const normalizedQuery = normalizeSearchText(filters.query);
  const scored = catalog.flatMap((product, catalogIndex) => {
    if (
      filters.category &&
      product.categorySlug !== filters.category
    ) return [];
    const score = scoreProduct(product, normalizedQuery);
    return score > 0 ? [{ product, score, catalogIndex }] : [];
  });

  scored.sort((left, right) => {
    if (filters.sort === "price-low") {
      return left.product.price - right.product.price;
    }
    if (filters.sort === "price-high") {
      return right.product.price - left.product.price;
    }
    if (filters.sort === "rating") {
      return right.product.rating - left.product.rating;
    }
    return right.score - left.score ||
      left.catalogIndex - right.catalogIndex;
  });

  return {
    products: scored.map(({ product }) => product),
    total: scored.length,
    normalizedQuery,
  };
}
```

- [ ] **Step 4: Update `/api/products`**

Read `q`, map current API sort values to `SortOption`, call `searchProducts`, then apply `limit` after searching:

```ts
const query = searchParams.get("q") ?? "";
const sortMap = {
  new: "featured",
  "price-asc": "price-low",
  "price-desc": "price-high",
  rating: "rating",
} as const;

const result = searchProducts(products, {
  query,
  category: category ?? undefined,
  sort: sortMap[sort as keyof typeof sortMap] ?? "featured",
});

const limitedProducts = limit
  ? result.products.slice(0, Number(limit))
  : result.products;
```

Return:

```ts
return NextResponse.json({
  products: limitedProducts,
  total: result.total,
  query: result.normalizedQuery,
});
```

Keep the existing single-product `id` branch ahead of search behavior.

- [ ] **Step 5: Update the API client**

Change `getProducts` to accept `q` and return the existing product array:

```ts
getProducts: (params?: {
  q?: string;
  sort?: string;
  category?: string;
  limit?: number;
}) => {
  const query = new URLSearchParams();
  if (params?.q) query.set("q", params.q);
  if (params?.sort) query.set("sort", params.sort);
  if (params?.category) query.set("category", params.category);
  if (params?.limit) query.set("limit", String(params.limit));
  return fetchJSON<{ products: Product[] }>(
    `/products?${query.toString()}`,
  ).then((response) => response.products);
},
```

- [ ] **Step 6: Align `Product` types**

Add `inStock: boolean` to `lib/api/types.ts` and use this shared `Product` type in search code. Do not change catalog entries.

- [ ] **Step 7: Run search and type tests**

```powershell
npx vitest run lib/search/__tests__/products.test.ts
npm run typecheck
```

Expected: all search tests pass and type checking succeeds.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add lib/search app/api/products/route.ts lib/api/client.ts lib/api/types.ts
git commit -m "feat: add ranked catalog search"
```

---

### Task 4: Build the Global Search Experience and URL-Driven Shop

**Files:**

- Create: `components/search/SearchDialog.tsx`
- Create: `components/search/__tests__/SearchDialog.test.tsx`
- Modify: `lib/store/ui.ts`
- Modify: `components/layout/Header.tsx`
- Replace: `app/shop/page.tsx`

- [ ] **Step 1: Write failing SearchDialog interaction tests**

Create `components/search/__tests__/SearchDialog.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SearchDialog } from "@/components/search/SearchDialog";

describe("SearchDialog", () => {
  it("focuses the input and closes with Escape", async () => {
    const user = userEvent.setup();
    const close = vi.fn();
    render(<SearchDialog open onClose={close} />);
    expect(screen.getByRole("combobox")).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(close).toHaveBeenCalledOnce();
  });

  it("shows real matching products and an accessible count", async () => {
    const user = userEvent.setup();
    render(<SearchDialog open onClose={() => undefined} />);
    await user.type(screen.getByRole("combobox"), "LIFX");
    expect(await screen.findByText(/results? found/i)).toBeInTheDocument();
    expect(screen.getAllByRole("option").length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run components/search/__tests__/SearchDialog.test.tsx
```

Expected: FAIL because the component does not exist.

- [ ] **Step 3: Extend `lib/store/ui.ts`**

```ts
interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  setCart: (open: boolean) => void;
  setSearch: (open: boolean) => void;
}

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  setCart: (cartOpen) => set({ cartOpen }),
  setSearch: (searchOpen) => set({ searchOpen }),
}));
```

- [ ] **Step 4: Create `SearchDialog.tsx`**

The component must:

- use `useDeferredValue` for the query;
- search `allProducts` with `searchProducts`;
- show at most six options;
- track an active option index;
- navigate to a product on Enter;
- navigate to `/shop?q=` on form submit;
- restore focus through the parent trigger;
- render `role="dialog"`, `role="combobox"`, `role="listbox"`, and `role="option"`;
- close through the backdrop, close button, or Escape;
- use only real product images.

The core query code is:

```tsx
const [query, setQuery] = useState("");
const deferredQuery = useDeferredValue(query);
const result = useMemo(
  () => searchProducts(allProducts, {
    query: deferredQuery,
    sort: "featured",
  }),
  [deferredQuery],
);
const visibleProducts = result.products.slice(0, 6);
```

The submit behavior is:

```tsx
function submitSearch(event: React.FormEvent) {
  event.preventDefault();
  const value = query.trim();
  onClose();
  router.push(value ? `/shop?q=${encodeURIComponent(value)}` : "/shop");
}
```

Use a `motion.div` transition with:

```tsx
transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
```

- [ ] **Step 5: Add Header actions**

In `Header.tsx`:

- import `Search`, `UserRound`, and `dynamic`;
- dynamically load `SearchDialog` with `ssr: false`;
- add Search before Account and Cart;
- link Account to `/account`;
- add corresponding Search and Account actions to the mobile panel;
- mark the current dialog trigger with `aria-expanded`.

Dynamic loading:

```tsx
const SearchDialog = dynamic(
  () => import("@/components/search/SearchDialog")
    .then((module) => module.SearchDialog),
  { ssr: false },
);
```

- [ ] **Step 6: Replace Shop state with URL state**

In `app/shop/page.tsx`:

- read `q`, `cat`, and `sort` from `useSearchParams`;
- validate sort against the four allowed values;
- calculate products through `searchProducts`;
- place a visible search input above filters;
- update parameters through `router.replace`;
- keep unrelated parameters when changing one filter;
- add `Top Rated`;
- retain Suspense;
- change empty-state copy according to whether `q` exists.

The URL helper is:

```tsx
function setParam(key: string, value: string) {
  const next = new URLSearchParams(searchParams.toString());
  if (value) next.set(key, value);
  else next.delete(key);
  router.replace(`/shop?${next.toString()}`, { scroll: false });
}
```

- [ ] **Step 7: Run component, search, and type tests**

```powershell
npx vitest run components/search/__tests__/SearchDialog.test.tsx lib/search/__tests__/products.test.ts
npm run typecheck
```

Expected: all tests pass.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add components/search components/layout/Header.tsx lib/store/ui.ts app/shop/page.tsx
git commit -m "feat: add global product search experience"
```

---

### Task 5: Implement the Local Authentication Adapter

**Files:**

- Create: `lib/auth/types.ts`
- Create: `lib/auth/crypto.ts`
- Create: `lib/auth/local-adapter.ts`
- Create: `lib/auth/__tests__/local-adapter.test.ts`

- [ ] **Step 1: Write failing authentication tests**

Create `lib/auth/__tests__/local-adapter.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { createLocalAuthAdapter } from "@/lib/auth/local-adapter";

describe("LocalAuthAdapter", () => {
  it("registers and restores a session without storing plaintext password", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    const session = await adapter.signUp({
      fullName: "Nora Chen",
      email: "nora@example.com",
      password: "Nexus!2026Strong",
    });

    expect(session.user.email).toBe("nora@example.com");
    expect(window.localStorage.getItem("nexus-auth"))
      .not.toContain("Nexus!2026Strong");
    expect((await adapter.getSession())?.user.id)
      .toBe(session.user.id);
  });

  it("normalizes email and rejects duplicates", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    await adapter.signUp({
      fullName: "Nora Chen",
      email: "NORA@example.com",
      password: "Nexus!2026Strong",
    });
    await expect(adapter.signUp({
      fullName: "Other Name",
      email: "nora@example.com",
      password: "Nexus!2026Strong",
    })).rejects.toMatchObject({ code: "EMAIL_EXISTS" });
  });

  it("rejects invalid credentials without revealing which field failed", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    await expect(adapter.signIn({
      email: "missing@example.com",
      password: "WrongPassword1!",
    })).rejects.toMatchObject({ code: "INVALID_CREDENTIALS" });
  });

  it("fails closed on corrupt storage", async () => {
    window.localStorage.setItem("nexus-auth", "{broken");
    const adapter = createLocalAuthAdapter(window.localStorage);
    expect(await adapter.getSession()).toBeNull();
    expect(window.localStorage.getItem("nexus-auth")).toBeNull();
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run lib/auth/__tests__/local-adapter.test.ts
```

Expected: FAIL because the adapter does not exist.

- [ ] **Step 3: Create `lib/auth/types.ts`**

```ts
export type AuthErrorCode =
  | "EMAIL_EXISTS"
  | "INVALID_CREDENTIALS"
  | "WEAK_PASSWORD"
  | "STORAGE_UNAVAILABLE";

export class AuthError extends Error {
  constructor(
    public readonly code: AuthErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export interface StoredAccount {
  id: string;
  fullName: string;
  email: string;
  salt: string;
  digest: string;
  createdAt: string;
}
```

- [ ] **Step 4: Create PBKDF2 helpers in `lib/auth/crypto.ts`**

```ts
const encoder = new TextEncoder();

function bytesToBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

function base64ToBytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (character) =>
    character.charCodeAt(0),
  );
}

export function createSalt(): string {
  return bytesToBase64(crypto.getRandomValues(new Uint8Array(16)));
}

export async function derivePasswordDigest(
  password: string,
  salt: string,
): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    hash: "SHA-256",
    salt: base64ToBytes(salt),
    iterations: 210_000,
  }, keyMaterial, 256);
  return bytesToBase64(new Uint8Array(bits));
}
```

- [ ] **Step 5: Create `lib/auth/local-adapter.ts`**

Implement `createLocalAuthAdapter(storage: Storage): AuthAdapter` with:

- storage key `nexus-auth`;
- `storedAuthSchema` validation;
- lower-cased trimmed email;
- password minimum of 12 characters, one upper-case, one lower-case, one number, and one symbol;
- seven-day session expiry;
- generic login failure;
- corrupt payload removal;
- `crypto.randomUUID()` identifiers.

Use constant-time digest comparison:

```ts
function equalDigest(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}
```

The adapter must serialize exactly:

```ts
{
  version: 1,
  accounts: StoredAccount[],
  session: {
    userId: string,
    createdAt: string,
    expiresAt: string,
  } | null,
}
```

- [ ] **Step 6: Run authentication tests**

```powershell
npx vitest run lib/auth/__tests__/local-adapter.test.ts
npm run typecheck
```

Expected: all local authentication tests pass.

- [ ] **Step 7: Commit when Git is available**

```powershell
git add lib/auth
git commit -m "feat: add local authentication adapter"
```

---

### Task 6: Build Authentication Pages, Session Provider, and Account Header State

**Files:**

- Create: `lib/auth/AuthProvider.tsx`
- Create: `components/account/AuthShell.tsx`
- Create: `components/account/LoginForm.tsx`
- Create: `components/account/RegisterForm.tsx`
- Create: `components/account/AccountDashboard.tsx`
- Create: `components/account/__tests__/auth-forms.test.tsx`
- Create: `app/account/login/page.tsx`
- Create: `app/account/register/page.tsx`
- Create: `app/account/page.tsx`
- Modify: `app/layout.tsx`
- Modify: `components/layout/Header.tsx`

- [ ] **Step 1: Write failing form tests**

Create `components/account/__tests__/auth-forms.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { RegisterForm } from "@/components/account/RegisterForm";

describe("RegisterForm", () => {
  it("shows field errors and keeps entered values", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);
    await user.type(screen.getByLabelText(/full name/i), "N");
    await user.type(screen.getByLabelText(/^email/i), "wrong");
    await user.type(screen.getByLabelText(/^password$/i), "short");
    await user.type(screen.getByLabelText(/confirm password/i), "different");
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveValue("N");
  });

  it("allows the password value to be revealed and concealed", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);
    const password = screen.getByLabelText(/^password$/i);
    expect(password).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: /show password/i }));
    expect(password).toHaveAttribute("type", "text");
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run components/account/__tests__/auth-forms.test.tsx
```

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Create `AuthProvider.tsx`**

Expose:

```ts
interface AuthContextValue {
  status: "loading" | "authenticated" | "unauthenticated";
  session: AuthSession | null;
  signUp(input: SignUpInput): Promise<AuthSession>;
  signIn(input: SignInInput): Promise<AuthSession>;
  signOut(): Promise<void>;
}
```

Instantiate `createLocalAuthAdapter(window.localStorage)` only in the browser. Restore the session in an effect and keep loading UI stable until restoration finishes.

- [ ] **Step 4: Mount `AuthProvider`**

In `app/layout.tsx`, nest providers in this order:

```tsx
<ToastProvider>
  <AuthProvider>
    <OrderProvider>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <CookieBanner />
    </OrderProvider>
  </AuthProvider>
  <div className="noise-overlay" />
</ToastProvider>
```

`OrderProvider` is created in Task 9; until then, mount only `AuthProvider`, then add `OrderProvider` in Task 9.

- [ ] **Step 5: Create the shared authentication shell**

`AuthShell.tsx` must render:

- a desktop-only editorial benefit column;
- a Double-Bezel form panel;
- a real catalog product image from an existing product record only if an image is used;
- the provided title, description, and child form;
- no generated or placeholder image.

Use:

```tsx
<div className="grid min-h-[calc(100vh-9rem)] lg:grid-cols-[0.9fr_1.1fr]">
  <aside className="hidden lg:flex auth-editorial-panel">...</aside>
  <section className="flex items-center justify-center px-4 py-16">
    <div className="bezel-outer w-full max-w-lg">
      <div className="bezel-inner p-6 sm:p-8">{children}</div>
    </div>
  </section>
</div>
```

- [ ] **Step 6: Build `LoginForm` and `RegisterForm`**

Requirements:

- controlled form state;
- Zod validation;
- field-level errors;
- `aria-describedby`;
- show/hide password;
- `useTransition` for pending state;
- a general `role="alert"` error;
- sanitized `next` redirect accepting only paths beginning with `/` and rejecting `//`;
- toast success feedback;
- no password value retained after success.

Sanitize redirects with:

```ts
function safeNextPath(value: string | null): string {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/account";
}
```

- [ ] **Step 7: Create routes**

Use `AuthShell` in:

- `/account/login` with `LoginForm`;
- `/account/register` with `RegisterForm`;
- `/account` with `AccountDashboard`.

`AccountDashboard` shows a loading shell during session restoration and redirects unauthenticated users to:

```ts
/account/login?next=%2Faccount
```

- [ ] **Step 8: Update Header account action**

Use `useAuth()`:

- loading: neutral account icon with no personal label;
- authenticated: account link accessible name includes the user’s first name;
- unauthenticated: account link accessible name is `Sign in or create account`.

Do not place email or full name in the global header.

- [ ] **Step 9: Run tests**

```powershell
npx vitest run components/account/__tests__/auth-forms.test.tsx lib/auth/__tests__/local-adapter.test.ts
npm run typecheck
```

Expected: all tests pass.

- [ ] **Step 10: Commit when Git is available**

```powershell
git add lib/auth components/account app/account app/layout.tsx components/layout/Header.tsx
git commit -m "feat: add local account experience"
```

---

### Task 7: Migrate the Cart to Stable Variant Identifiers

**Files:**

- Modify: `lib/store/cart.ts`
- Create: `lib/store/__tests__/cart.test.ts`
- Modify: `components/product/ProductCard.tsx`
- Modify: `components/product/ProductDetailClient.tsx`
- Modify: `components/cart/CartDrawer.tsx`
- Modify: `app/cart/page.tsx`

- [ ] **Step 1: Write failing cart migration tests**

Create `lib/store/__tests__/cart.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { migrateCartState } from "@/lib/store/cart";

describe("cart persistence migration", () => {
  it("preserves legacy variant titles and marks IDs for reconciliation", () => {
    const migrated = migrateCartState({
      items: [{
        productId: "product-1",
        title: "Product",
        price: 1999,
        image: "https://cdn.shopify.com/example.jpg",
        qty: 2,
        variant: "Black",
      }],
    }, 1);
    expect(migrated.items[0]).toMatchObject({
      variantId: "",
      variantTitle: "Black",
      quantity: 2,
    });
  });

  it("caps quantity at ten", () => {
    const migrated = migrateCartState({
      items: [{
        productId: "product-1",
        variantId: "variant-1",
        variantTitle: "Black",
        title: "Product",
        price: 1999,
        image: "https://cdn.shopify.com/example.jpg",
        quantity: 40,
      }],
    }, 2);
    expect(migrated.items[0]?.quantity).toBe(10);
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run lib/store/__tests__/cart.test.ts
```

Expected: FAIL because `migrateCartState` does not exist.

- [ ] **Step 3: Replace the cart item contract**

Use:

```ts
export interface CartItem {
  productId: string;
  variantId: string;
  variantTitle: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}
```

Rename internal `qty` use to `quantity` and update `add`, `remove`, `updateQty`, `cartCount`, and `cartTotal`.

- [ ] **Step 4: Add the versioned migration**

Export:

```ts
export function migrateCartState(
  persisted: unknown,
  version: number,
): Pick<CartState, "items"> {
  const source = persisted as { items?: Array<Record<string, unknown>> };
  const items = Array.isArray(source?.items) ? source.items : [];
  return {
    items: items.flatMap((item) => {
      const productId = String(item.productId ?? "");
      const title = String(item.title ?? "");
      const image = String(item.image ?? "");
      if (!productId || !title || !image) return [];
      return [{
        productId,
        variantId: version >= 2 ? String(item.variantId ?? "") : "",
        variantTitle: String(item.variantTitle ?? item.variant ?? "Default"),
        title,
        price: Number(item.price ?? 0),
        image,
        quantity: Math.min(10, Math.max(
          1,
          Number(item.quantity ?? item.qty ?? 1),
        )),
      }];
    }),
  };
}
```

Configure Zustand persist:

```ts
{
  name: "nexus-cart",
  version: 2,
  migrate: migrateCartState,
}
```

- [ ] **Step 5: Update product add calls**

`ProductCard` must include variant IDs in its local product type:

```ts
variants?: {
  id: string;
  title: string;
  price?: number;
  available: boolean;
}[];
```

Add:

```ts
add({
  productId: product.id,
  variantId: firstAvailableVariant!.id,
  variantTitle: firstAvailableVariant!.title || "Default",
  title: product.title,
  price: firstAvailableVariant?.price || product.price,
  image: product.images[0] || "",
  quantity: 1,
});
```

Apply the same contract to both add-to-cart calls in `ProductDetailClient`.

- [ ] **Step 6: Update cart rendering**

Replace all:

- `item.qty` with `item.quantity`;
- `item.variant` with `item.variantTitle`;
- `remove(productId, variant)` with `remove(productId, variantId || variantTitle)`;
- image `alt=""` with the product title where applicable.

Bring `app/cart/page.tsx` onto existing `bezel-outer`, `bezel-inner`, `btn-primary`, and CSS token classes; remove its inline compatibility styles.

- [ ] **Step 7: Run cart and type tests**

```powershell
npx vitest run lib/store/__tests__/cart.test.ts
npm run typecheck
```

Expected: migration tests pass and all existing cart consumers compile.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add lib/store/cart.ts lib/store/__tests__/cart.test.ts components/product components/cart app/cart/page.tsx
git commit -m "refactor: add stable cart variant identifiers"
```

---

### Task 8: Build the Authoritative Quote Service and Route

**Files:**

- Create: `lib/commerce/quote.ts`
- Create: `lib/commerce/__tests__/quote.test.ts`
- Create: `app/api/checkout/quote/route.ts`

- [ ] **Step 1: Write failing quote tests**

Create `lib/commerce/__tests__/quote.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import { buildCheckoutQuote, QuoteError } from "@/lib/commerce/quote";

describe("buildCheckoutQuote", () => {
  const product = products.find((item) =>
    item.variants.some((variant) => variant.available),
  )!;
  const variant = product.variants.find((item) => item.available)!;

  it("uses catalog prices instead of client prices", () => {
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
    expect(quote.subtotal).toBe(
      Math.round(variant.price * 100) * 2,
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

  it("rejects unavailable or missing variants", () => {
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
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run lib/commerce/__tests__/quote.test.ts
```

Expected: FAIL because the quote service does not exist.

- [ ] **Step 3: Create `lib/commerce/quote.ts`**

Implement:

```ts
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
```

`buildCheckoutQuote` must:

- use a module-level `Map` keyed by product ID;
- resolve an exact variant ID, or exact title only for an empty legacy ID;
- require `available === true`;
- cap each line at 10 and cart total at 50 units;
- convert dollar prices to integer cents with `Math.round(price * 100)`;
- use shipping values from `siteConfig.shipping`;
- return `tax: null`;
- return `totalBeforeTax = subtotal + shipping`.

Shipping rules:

```ts
const shippingRates = {
  standard: subtotal > siteConfig.shipping.freeThreshold * 100
    ? 0
    : Math.round(siteConfig.shipping.standardRate * 100),
  expedited: Math.round(siteConfig.shipping.expeditedRate * 100),
  overnight: Math.round(siteConfig.shipping.overnightRate * 100),
};
```

- [ ] **Step 4: Create the POST route**

`app/api/checkout/quote/route.ts` must:

- parse JSON with a Zod request schema;
- call `buildCheckoutQuote`;
- return `400` for invalid input;
- return `409` for stale or unavailable catalog items;
- return only canonical quote values.

Response shape:

```ts
return NextResponse.json({ quote });
```

Error shape:

```ts
return NextResponse.json({
  error: {
    code: error.code,
    message: error.message,
    productId: error.productId ?? null,
  },
}, { status });
```

- [ ] **Step 5: Run quote tests**

```powershell
npx vitest run lib/commerce/__tests__/quote.test.ts
npm run typecheck
```

Expected: all quote tests pass.

- [ ] **Step 6: Commit when Git is available**

```powershell
git add lib/commerce/quote.ts lib/commerce/__tests__/quote.test.ts app/api/checkout/quote/route.ts
git commit -m "feat: add authoritative checkout quotes"
```

---

### Task 9: Implement Local Orders, Payment Capability, and Order Context

**Files:**

- Create: `lib/orders/local-repository.ts`
- Create: `lib/orders/__tests__/local-repository.test.ts`
- Create: `lib/orders/OrderProvider.tsx`
- Create: `lib/payments/local-adapter.ts`
- Create: `lib/payments/__tests__/local-adapter.test.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write failing repository and payment tests**

Create `lib/orders/__tests__/local-repository.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { createLocalOrderRepository } from "@/lib/orders/local-repository";
import { validOrderInput } from "@/tests/fixtures/commerce";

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
```

Create `lib/payments/__tests__/local-adapter.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { createLocalPaymentAdapter } from "@/lib/payments/local-adapter";

describe("LocalPaymentAdapter", () => {
  it("allows awaiting-payment creation in local mode", async () => {
    const adapter = createLocalPaymentAdapter("local");
    expect(await adapter.getCapabilities()).toEqual({
      configured: true,
      methods: [],
    });
  });

  it("blocks checkout in disabled mode", async () => {
    const adapter = createLocalPaymentAdapter("disabled");
    expect(await adapter.getCapabilities()).toEqual({
      configured: false,
      methods: [],
    });
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run lib/orders/__tests__/local-repository.test.ts lib/payments/__tests__/local-adapter.test.ts
```

Expected: FAIL because the repository and adapter do not exist.

- [ ] **Step 3: Create the local order repository**

`createLocalOrderRepository(storage)` must:

- use key `nexus-orders`;
- validate with `storedOrdersSchema`;
- clear only corrupt order storage;
- snapshot all quote lines;
- generate `id` and `accessToken` UUIDs;
- force `status: "awaiting_payment"`;
- force `paymentReference: null`;
- sort user orders newest first;
- require both ID and access token for direct lookup.

Core creation:

```ts
const order: Order = {
  id: crypto.randomUUID(),
  accessToken: crypto.randomUUID(),
  userId: input.userId,
  status: "awaiting_payment",
  contact: input.contact,
  shippingAddress: input.shippingAddress,
  shippingMethod: input.quote.shippingMethod,
  lines: input.quote.lines.map((line) => ({ ...line })),
  subtotal: input.quote.subtotal,
  shipping: input.quote.shipping,
  tax: null,
  totalBeforeTax: input.quote.totalBeforeTax,
  paymentReference: null,
  createdAt: new Date().toISOString(),
};
```

- [ ] **Step 4: Create the local payment adapter**

```ts
import type {
  Order,
  PaymentAdapter,
  PaymentStartResult,
} from "@/lib/commerce/types";
import type { CommerceMode } from "@/lib/commerce/config";

export function createLocalPaymentAdapter(
  mode: CommerceMode,
): PaymentAdapter {
  return {
    async getCapabilities() {
      return {
        configured: mode === "local",
        methods: [],
      };
    },
    async start(_order: Order): Promise<PaymentStartResult> {
      if (mode !== "local") {
        throw new Error("Checkout is temporarily unavailable.");
      }
      return {
        orderStatus: "awaiting_payment",
        paymentReference: null,
      };
    },
    async getStatus() {
      return "awaiting_payment";
    },
  };
}
```

- [ ] **Step 5: Create `OrderProvider.tsx`**

Expose:

```ts
interface OrderContextValue {
  createOrder(input: CreateOrderInput): Promise<Order>;
  getOrder(id: string, token: string): Promise<Order | null>;
  listOrders(userId: string): Promise<Order[]>;
  capabilities: PaymentCapabilities | null;
}
```

Initialize local repository and payment adapter in the browser, resolve capabilities once, and refresh account order lists after creation.

- [ ] **Step 6: Mount the provider**

Update `app/layout.tsx` to use the provider nesting shown in Task 6.

- [ ] **Step 7: Run tests**

```powershell
npx vitest run lib/orders/__tests__/local-repository.test.ts lib/payments/__tests__/local-adapter.test.ts
npm run typecheck
```

Expected: all tests pass.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add lib/orders lib/payments app/layout.tsx
git commit -m "feat: add local orders and payment capability"
```

---

### Task 10: Build the Checkout Form and Order Summary

**Files:**

- Create: `components/checkout/CheckoutForm.tsx`
- Create: `components/checkout/CheckoutClient.tsx`
- Create: `components/checkout/OrderSummary.tsx`
- Create: `components/checkout/__tests__/CheckoutForm.test.tsx`
- Replace: `app/checkout/page.tsx`

- [ ] **Step 1: Write failing checkout component tests**

Create `components/checkout/__tests__/CheckoutForm.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { validCartItems } from "@/tests/fixtures/commerce";

describe("CheckoutForm", () => {
  it("validates contact fields before delivery", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm initialItems={validCartItems} mode="local" />);
    await user.click(screen.getByRole("button", { name: /continue to delivery/i }));
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /contact/i }))
      .toBeInTheDocument();
  });

  it("does not render payment credential fields", () => {
    render(<CheckoutForm initialItems={validCartItems} mode="local" />);
    expect(screen.queryByLabelText(/card number/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/security code/i)).not.toBeInTheDocument();
  });

  it("blocks final submission when commerce is disabled", async () => {
    render(<CheckoutForm initialItems={validCartItems} mode="disabled" />);
    expect(await screen.findByText(
      "Checkout is temporarily unavailable.",
    )).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run components/checkout/__tests__/CheckoutForm.test.tsx
```

Expected: FAIL because the checkout component does not exist.

- [ ] **Step 3: Create `OrderSummary.tsx`**

Render:

- every quote line with real image and descriptive alt text;
- item title, variant, quantity, and line total;
- subtotal and shipping;
- `Tax — Calculated during payment`;
- `Total before tax`;
- a sticky desktop shell with Double-Bezel structure;
- an `aria-live="polite"` total region.

Use `formatUSD(cents / 100)` because quotes use integer cents.

- [ ] **Step 4: Create `CheckoutForm.tsx`**

State:

```ts
type CheckoutStage = "contact" | "delivery" | "review";

const [stage, setStage] = useState<CheckoutStage>("contact");
const [contact, setContact] = useState<CheckoutContact>(...);
const [address, setAddress] = useState<ShippingAddress>(...);
const [shippingMethod, setShippingMethod] =
  useState<ShippingMethod>("standard");
const [quote, setQuote] = useState<CheckoutQuote | null>(null);
const [errors, setErrors] = useState<Record<string, string>>({});
```

Behavior:

- prefill signed-in name and email once without overwriting customer edits;
- validate the current stage with Zod;
- request `/api/checkout/quote` before entering review;
- reconcile returned canonical variant IDs into the cart;
- show a line-specific stale-item error on `409`;
- keep form state on API failure;
- use shipping radio cards;
- allow Edit from the review summary;
- create a local order only when capabilities are configured;
- clear the cart only after local order creation succeeds;
- navigate with both ID and access token:

```ts
router.push(
  `/checkout/result/${order.id}?access=${encodeURIComponent(order.accessToken)}`,
);
```

Do not render a payment-method selector because the local adapter reports no methods.

- [ ] **Step 5: Create the client boundary and replace `app/checkout/page.tsx`**

Create `components/checkout/CheckoutClient.tsx`:

```tsx
"use client";

import Link from "next/link";
import type { CommerceMode } from "@/lib/commerce/config";
import { useCart } from "@/lib/store/cart";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export function CheckoutClient({ mode }: { mode: CommerceMode }) {
  const items = useCart((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-28 text-center">
        <h1 className="font-display text-4xl tracking-tighter">
          Your cart is empty
        </h1>
        <p className="mb-8 mt-4 text-[var(--text-secondary)]">
          Add products before checking out.
        </p>
        <Link href="/shop" className="btn-primary inline-flex">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <CheckoutForm
      initialItems={items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        variantTitle: item.variantTitle,
        quantity: item.quantity,
      }))}
      mode={mode}
    />
  );
}
```

Replace `app/checkout/page.tsx` with a server component:

```tsx
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { getCommerceMode } from "@/lib/commerce/config";

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8 lg:py-20">
      <CheckoutClient mode={getCommerceMode()} />
    </main>
  );
}
```

Only the non-secret mode value crosses the server/client boundary.

- [ ] **Step 6: Apply motion and focus behavior**

- stage change uses Framer Motion with `[0.32, 0.72, 0, 1]`;
- reduced motion inherits existing CSS;
- stage heading receives focus after navigation;
- invalid submissions focus the first invalid field;
- browser back does not erase entered form data within the mounted checkout.

- [ ] **Step 7: Run tests**

```powershell
npx vitest run components/checkout/__tests__/CheckoutForm.test.tsx lib/commerce/__tests__/quote.test.ts
npm run typecheck
```

Expected: all tests pass.

- [ ] **Step 8: Commit when Git is available**

```powershell
git add components/checkout app/checkout/page.tsx
git commit -m "feat: add provider-ready checkout flow"
```

---

### Task 11: Add the Order Result and Account Order History

**Files:**

- Create: `components/checkout/OrderResult.tsx`
- Create: `app/checkout/result/[id]/page.tsx`
- Modify: `components/account/AccountDashboard.tsx`
- Create: `components/checkout/__tests__/OrderResult.test.tsx`

- [ ] **Step 1: Write failing result-state tests**

Create `components/checkout/__tests__/OrderResult.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrderResult } from "@/components/checkout/OrderResult";
import { awaitingPaymentOrder } from "@/tests/fixtures/commerce";

describe("OrderResult", () => {
  it("states clearly that local orders still require payment", () => {
    render(<OrderResult order={awaitingPaymentOrder} />);
    expect(screen.getByRole("heading", {
      name: /order created/i,
    })).toBeInTheDocument();
    expect(screen.getByText(/payment is still required/i))
      .toBeInTheDocument();
    expect(screen.queryByText(/payment successful/i))
      .not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run and verify failure**

```powershell
npx vitest run components/checkout/__tests__/OrderResult.test.tsx
```

Expected: FAIL because `OrderResult` does not exist.

- [ ] **Step 3: Create `OrderResult.tsx`**

For `awaiting_payment`, render:

- heading `Order created`;
- status badge `Awaiting payment`;
- message `Your order details are saved. Payment is still required before fulfillment can begin.`;
- order reference using the first eight UUID characters in upper case;
- contact, delivery, items, subtotal, shipping, and total before tax;
- actions to return to shop and open account when signed in.

Define explicit branches for:

- `paid`: `Payment confirmed`;
- `payment_failed`: `Payment was not completed`;
- `cancelled`: `Order cancelled`.

The local flow reaches only `awaiting_payment`.

- [ ] **Step 4: Create the result route**

The route component reads `id` and `access` and renders a small client loader that calls `getOrder(id, access)`.

Invalid or missing access renders:

```text
We couldn’t find that order.
```

with a link to `/shop`. Do not reveal whether the order ID exists.

- [ ] **Step 5: Complete `AccountDashboard`**

Use `listOrders(session.user.id)` and render:

- newest orders first;
- order reference;
- local date;
- status label;
- item count;
- total before tax;
- empty state linking to `/shop`;
- logout button.

Do not render guest orders in an account.

- [ ] **Step 6: Run tests**

```powershell
npx vitest run components/checkout/__tests__/OrderResult.test.tsx
npm run typecheck
```

Expected: result-state tests and type checking pass.

- [ ] **Step 7: Commit when Git is available**

```powershell
git add components/checkout/OrderResult.tsx app/checkout/result components/account/AccountDashboard.tsx
git commit -m "feat: add order results and account history"
```

---

### Task 12: Finish Visual States, Accessibility, and Prohibited-Copy Guard

**Files:**

- Modify: `app/globals.css`
- Modify: `components/ui/input.tsx`
- Modify: `components/ui/Toast.tsx`
- Create: `scripts/check-prohibited-copy.mjs`

- [ ] **Step 1: Add named visual classes**

Add classes using existing tokens:

```css
.commerce-shell {
  background:
    radial-gradient(circle at 15% 10%, var(--accent-glow), transparent 32%),
    var(--bg);
}

.auth-editorial-panel {
  background:
    radial-gradient(circle at 30% 20%, var(--accent-glow-strong), transparent 38%),
    var(--bg-secondary);
  border-right: 1px solid var(--border);
}

.field-error {
  color: var(--danger);
  font-size: 0.75rem;
  line-height: 1.4;
}

.status-awaiting {
  color: var(--warning);
  background: color-mix(in srgb, var(--warning) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--warning) 32%, transparent);
}

.search-result-active {
  background: var(--surface-elevated);
  box-shadow: inset 3px 0 0 var(--accent);
}

.checkout-step-active {
  color: var(--text);
  border-color: var(--accent);
}
```

Use Double-Bezel classes for all major search, auth, account, checkout, and result cards. Do not change the home-page layout or global color tokens.

- [ ] **Step 2: Make `Input` error-aware**

Extend `Input` with:

```ts
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}
```

Apply:

```tsx
aria-invalid={invalid || undefined}
className={cn(
  "...existing classes...",
  invalid && "border-[var(--danger)] focus-visible:ring-[var(--danger)]",
  className,
)}
```

- [ ] **Step 3: Make Toast accessible**

Change the container to:

```tsx
<div
  className="fixed top-20 right-4 z-[100] flex flex-col gap-2"
  aria-live="polite"
  aria-atomic="false"
>
```

Set error toast items to `role="alert"` and other toast items to `role="status"`. Replace the undefined `--color-info` use with `--accent`.

- [ ] **Step 4: Create the copy guard**

Create `scripts/check-prohibited-copy.mjs`:

```js
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const roots = ["app", "components", "config"];
const extensions = new Set([".ts", ".tsx", ".css"]);
const prohibited = [
  /\bDemo store\b/i,
  /\bpayment not connected\b/i,
  /\bAvailable at launch\b/i,
  /\btest payment\b/i,
  /\bmock payment\b/i,
];

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return filesUnder(target);
    return extensions.has(path.extname(entry.name)) ? [target] : [];
  }));
  return files.flat();
}

const files = (await Promise.all(roots.map(filesUnder))).flat();
const violations = [];
for (const file of files) {
  const source = await readFile(file, "utf8");
  for (const pattern of prohibited) {
    if (pattern.test(source)) violations.push(`${file}: ${pattern}`);
  }
}

if (violations.length > 0) {
  console.error(violations.join("\n"));
  process.exit(1);
}

console.log("Customer-facing copy guard passed.");
```

- [ ] **Step 5: Run targeted accessibility tests**

Add assertions to component tests:

```tsx
expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
expect(screen.getByRole("combobox")).toHaveAccessibleName("Search products");
expect(screen.getByLabelText(/^email/i)).toHaveAttribute("aria-invalid", "true");
```

- [ ] **Step 6: Run static verification**

```powershell
npm run check:copy
npm run typecheck
npm run lint
npm run test
```

Expected: every command passes.

- [ ] **Step 7: Commit when Git is available**

```powershell
git add app/globals.css components/ui scripts/check-prohibited-copy.mjs
git commit -m "fix: polish commerce accessibility and safeguards"
```

---

### Task 13: Add End-to-End Commerce Journeys

**Files:**

- Create: `tests/e2e/commerce.spec.ts`
- Create: `tests/e2e/helpers/checkout.ts`

- [ ] **Step 1: Install Playwright browser binaries**

Run:

```powershell
npx playwright install chromium
```

Expected: Chromium installs successfully.

- [ ] **Step 2: Create the shared checkout helper**

Create `tests/e2e/helpers/checkout.ts`:

```ts
import type { Page } from "@playwright/test";

export async function completeCheckoutDetails(
  page: Page,
  contact: {
    email: string;
    fullName: string;
    phone: string;
  },
) {
  await page.getByLabel("Email").fill(contact.email);
  await page.getByLabel("Full name").fill(contact.fullName);
  await page.getByLabel("Phone").fill(contact.phone);
  await page.getByRole("button", {
    name: "Continue to delivery",
  }).click();
  await page.getByLabel("Address line 1").fill("3400 Mission St");
  await page.getByLabel("Address line 2").fill("Suite 400");
  await page.getByLabel("City").fill("San Francisco");
  await page.getByLabel("State or region").fill("CA");
  await page.getByLabel("Postal code").fill("94110");
  await page.getByLabel("Country").selectOption("US");
  await page.getByRole("button", { name: "Review order" }).click();
}
```

- [ ] **Step 3: Create the E2E suite**

Create `tests/e2e/commerce.spec.ts`:

```ts
import { expect, test } from "@playwright/test";
import {
  completeCheckoutDetails,
} from "./helpers/checkout";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("searches a real product and adds it to cart", async ({ page }) => {
  await page.getByRole("button", { name: "Search products" }).click();
  await page.getByRole("combobox", { name: "Search products" }).fill("LIFX");
  const firstResult = page.getByRole("option").first();
  await expect(firstResult).toBeVisible();
  await firstResult.click();
  await page.getByRole("button", { name: /add to cart/i }).click();
  await expect(page.getByText(/your cart \(1\)/i)).toBeVisible();
});

test("registers, signs out, and signs back in", async ({ page }) => {
  await page.goto("/account/register");
  await page.getByLabel("Full name").fill("Nora Chen");
  await page.getByLabel("Email").fill("nora@example.com");
  await page.getByLabel(/^Password$/).fill("Nexus!2026Strong");
  await page.getByLabel("Confirm password").fill("Nexus!2026Strong");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/account$/);
  await page.getByRole("button", { name: "Sign out" }).click();
  await page.goto("/account/login");
  await page.getByLabel("Email").fill("nora@example.com");
  await page.getByLabel("Password").fill("Nexus!2026Strong");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/account$/);
});

test("creates a guest order awaiting payment without card fields", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("button", { name: /add/i }).first().click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await completeCheckoutDetails(page, {
    email: "guest@example.com",
    fullName: "Guest Buyer",
    phone: "+14155550188",
  });
  await expect(page.getByLabel(/card number/i)).toHaveCount(0);
  await page.getByRole("button", { name: "Create order" }).click();
  await expect(page.getByText("Awaiting payment")).toBeVisible();
  await expect(page.getByText(/payment is still required/i)).toBeVisible();
});

test("shows signed-in local orders in account history", async ({ page }) => {
  await page.goto("/account/register");
  await page.getByLabel("Full name").fill("Nora Chen");
  await page.getByLabel("Email").fill("nora@example.com");
  await page.getByLabel(/^Password$/).fill("Nexus!2026Strong");
  await page.getByLabel("Confirm password").fill("Nexus!2026Strong");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.goto("/shop");
  await page.getByRole("button", { name: /add/i }).first().click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await expect(page.getByLabel("Email")).toHaveValue("nora@example.com");
  await completeCheckoutDetails(page, {
    email: "nora@example.com",
    fullName: "Nora Chen",
    phone: "+14155550188",
  });
  await page.getByRole("button", { name: "Create order" }).click();
  await page.goto("/account");
  await expect(page.getByText("Awaiting payment")).toBeVisible();
});
```

- [ ] **Step 4: Run desktop and mobile E2E**

```powershell
npm run test:e2e
```

Expected: all four journeys pass in both Playwright projects.

- [ ] **Step 5: Commit when Git is available**

```powershell
git add tests/e2e playwright.config.ts
git commit -m "test: cover complete commerce journeys"
```

---

### Task 14: Final Production Verification

**Files:**

- Verify all modified and created files.
- Update: `HANDOVER.md` at the project root after implementation.

- [ ] **Step 1: Run the complete verification command**

```powershell
npm run verify
```

Expected:

- TypeScript passes.
- ESLint passes.
- Unit and component tests pass.
- Prohibited-copy guard passes.
- Next.js production build succeeds.

- [ ] **Step 2: Run E2E**

```powershell
npm run test:e2e
```

Expected: desktop and mobile projects pass.

- [ ] **Step 3: Inspect production-mode protection**

Run:

```powershell
$env:NEXT_PUBLIC_COMMERCE_MODE='disabled'
npm run build
$serverProcess = Start-Process -FilePath "npm.cmd" `
  -ArgumentList @("run", "start", "--", "-p", "3023") `
  -WorkingDirectory "D:\site-factory\sites\site-004-smart-home\nextjs" `
  -WindowStyle Hidden `
  -PassThru
```

Open checkout with a populated cart and verify:

- search still works;
- account pages still render;
- no card fields exist;
- final order submission is unavailable;
- the only configuration message is `Checkout is temporarily unavailable.`

Stop the server after inspection and remove the temporary process-scoped environment value:

```powershell
Stop-Process -Id $serverProcess.Id
Remove-Item Env:NEXT_PUBLIC_COMMERCE_MODE
```

- [ ] **Step 4: Perform manual accessibility review**

At 1440×900 and 390×844:

- open and close search with keyboard only;
- navigate results with arrow keys;
- complete registration without a mouse;
- verify error focus in checkout;
- verify focus restoration after the search dialog closes;
- verify no horizontal overflow;
- verify Double-Bezel nesting is visible but not clipped;
- verify reduced motion disables non-essential transitions.

- [ ] **Step 5: Verify product integrity**

Run an existing or temporary read-only validation script to confirm:

- 120 products remain.
- Every product has at least one image.
- Product image URLs remain unique across products.
- Every product image host is `cdn.shopify.com`.

Expected: the same product count and image guarantees as before implementation.

- [ ] **Step 6: Update `HANDOVER.md`**

Document:

- new routes;
- search URL parameters;
- storage keys and schema versions;
- local-only authentication limitation;
- production checkout guard;
- adapter replacement points;
- verification command;
- required steps for a future real provider.

Do not describe the public site as a demo or test store.

- [ ] **Step 7: Commit when Git is available**

```powershell
git add .
git commit -m "docs: hand off completed commerce flows"
```

---

## Execution Order and Checkpoints

1. Tasks 1–4 produce fully testable search.
2. Tasks 5–6 produce fully testable local authentication.
3. Tasks 7–9 stabilize cart, quote, orders, and provider boundaries.
4. Tasks 10–11 produce checkout, result, and account history.
5. Tasks 12–14 harden accessibility, wording, E2E behavior, build, and handoff.

Do not start checkout UI before Tasks 7–9 pass. Do not claim payment support until a live provider implementation and verified webhook handling replace the local payment adapter.

## Later Live-Provider Replacement

The future provider integration must:

- implement `AuthAdapter`, `OrderRepository`, and `PaymentAdapter`;
- keep password and session secrets out of client storage;
- create payment sessions from server-validated cart identifiers;
- use provider-reported payment methods rather than hard-coded availability;
- mark orders paid only after a verified server-side provider event;
- preserve the current routes and UI contracts.

For Stripe, use Checkout Sessions for one-time payments and a verified webhook event for paid-state transitions. For another gateway, apply the same server-validation and verified-event boundary.
