# Nexus Commerce Completion Design

**Date:** 2026-07-27  
**Status:** Approved  
**Project:** `D:\site-factory\sites\site-004-smart-home\nextjs`

## Goal

Complete the storefront journey from product discovery through account access and checkout without connecting a live authentication service, payment gateway, processor, or merchant account yet.

The release must provide:

- Real product search across the existing 120-product catalog.
- Working local registration, login, logout, and session restoration.
- Guest and signed-in checkout flows with contact, shipping, review, and order-result states.
- Local orders that are explicitly stored as awaiting payment.
- Stable provider boundaries so live authentication, order storage, and payment services can replace local adapters without rebuilding the UI.

## Product Position

This is a provider-ready storefront release, not a payment simulation. The site must never request or store card numbers without a real payment provider, and it must never represent a local order as paid.

When a production build has no payment provider configured, checkout must stop safely with the neutral customer-facing message:

> Checkout is temporarily unavailable.

No page may use demo, test, staging, mock, placeholder-launch, or “Available at launch” language.

## Existing Design Constraints

All new surfaces extend the current Nexus design system:

- OLED black background, Electric Blue accent, Geist and Geist Mono.
- Ethereal Glass layering and controlled radial glow.
- Double-Bezel outer shell and inset inner surface for major cards.
- Existing CSS variables and `@theme inline` mappings.
- Framer Motion transitions with the existing cubic-bezier motion language.
- Existing Lucide icon family.
- Existing 120 real Shopify products and their Shopify CDN images.

The home page structure, product data, catalog image rules, header height, footer structure, and overall brand direction remain unchanged.

## Scope

### Included

1. Global product search.
2. Search-aware shop results.
3. Registration, login, logout, and local session restoration.
4. Account overview with profile summary and local order history.
5. Guest-first checkout.
6. Signed-in contact prefill.
7. Shipping address capture and validation.
8. Server-derived local order quote from product and variant identifiers.
9. Awaiting-payment order creation.
10. Order result page.
11. Provider interfaces for authentication, orders, and payment.
12. Production guard when no payment provider exists.
13. Unit, component, and end-to-end coverage.

### Excluded

- Live payment capture.
- Card, bank-account, or wallet credential collection.
- Merchant onboarding.
- Email verification, transactional email, and password-recovery delivery.
- Social login.
- Saved payment methods.
- Address book management.
- Inventory reservation.
- Fulfillment, shipment tracking, refunds, and tax remittance.
- Administrative order management.

These exclusions are provider concerns and do not prevent the approved local experience from being implemented and tested.

## Experience Architecture

### Global Header

The desktop action group contains Search, Account, and Cart in that order. Mobile navigation exposes the same capabilities without hiding them behind product-category links.

Search opens a centered glass command panel on desktop and a full-screen search surface on mobile. Account opens the appropriate destination based on session state:

- Signed out: `/account/login`
- Signed in: `/account`

### Product Search

Search is fully functional against the real catalog.

Searchable fields:

1. Product title.
2. Brand.
3. Category name and category slug.
4. Tags.
5. Short description.

Ranking order:

1. Exact normalized title match.
2. Title prefix match.
3. Title substring match.
4. Brand match.
5. Category match.
6. Tag match.
7. Description match.

Ties retain catalog order to avoid unstable result movement.

The global search panel shows up to six results with the real product image, title, category, and price. Keyboard behavior includes:

- Automatic focus when opened.
- Arrow-key result movement.
- Enter to open the highlighted product.
- Escape to close.
- A visible focus state.
- An ARIA live result count.

Submitting a query navigates to `/shop?q=<query>`. The shop page treats URL parameters as the source of truth and combines:

- `q` for keyword search.
- `cat` for category.
- `sort` for sorting.

Clearing one filter preserves the others. Empty results offer clear-search and view-all actions plus category suggestions.

### Registration and Login

Routes:

- `/account/login`
- `/account/register`
- `/account`

Login and registration use an editorial two-column composition on desktop:

- Left: concise Nexus trust and account-benefit content.
- Right: a Double-Bezel form card.

Mobile collapses to a single form card without decorative content preceding the primary task.

Registration fields:

- Full name.
- Email.
- Password.
- Confirm password.

Login fields:

- Email.
- Password.

Both flows provide:

- Field-level labels and errors.
- Password visibility control.
- Pending and disabled submission states.
- A general form error region.
- Links between login and registration.
- Redirect back to the intended route after success.

The local adapter stores a salted password-derived digest, never plaintext. This limits accidental exposure but does not make browser storage production authentication. Production authentication must replace the local adapter before real customer accounts are accepted.

### Account

The account route contains:

- Customer name and email.
- Logout action.
- Order-history list.
- Empty-order state with a shop action.
- Order status, date, total, and item count.

Orders remain scoped to the locally authenticated account identifier. Guest orders remain accessible only through their order result route in the same browser.

### Checkout

Checkout remains a single responsive route with three visible stages:

1. Contact.
2. Delivery.
3. Review.

The desktop layout uses a two-column grid:

- Left: staged forms.
- Right: sticky Double-Bezel order summary.

Mobile places the summary below the current form stage and keeps the primary action visible without covering content.

Guest checkout is the default. Signed-in customers receive prefilled name and email values but can edit checkout contact data without changing their account profile.

The checkout form collects:

- Email.
- Full name.
- Phone.
- Address line 1.
- Address line 2, optional.
- City.
- State or region.
- Postal code.
- Country.
- Shipping method.

No payment credential fields are rendered by the local adapter.

The review stage shows:

- Product, selected variant, quantity, and line price.
- Subtotal.
- Shipping.
- Tax status as calculated at payment, without a fabricated percentage.
- Total before tax.
- Contact and delivery summary with edit actions.

Submitting the local flow creates an order with `awaiting_payment` status and navigates to the result route. Copy must state that the order has been created and payment is still required. It must not claim payment success or fulfillment.

When a live payment adapter is added, the same stage requests the adapter’s capabilities and renders the provider’s secure checkout surface. The UI must not hard-code specific payment methods; the provider reports what is available.

## Domain Boundaries

### Product Search Service

```ts
interface ProductSearchFilters {
  query: string;
  category?: string;
  sort: "featured" | "price-low" | "price-high" | "rating";
}

interface ProductSearchResult {
  products: Product[];
  total: number;
  normalizedQuery: string;
}
```

The search service is a pure shared function used by the shop page, search panel, and `/api/products` query support.

### Authentication Adapter

```ts
interface AuthUser {
  id: string;
  fullName: string;
  email: string;
}

interface AuthSession {
  user: AuthUser;
  createdAt: string;
}

interface AuthAdapter {
  signUp(input: SignUpInput): Promise<AuthSession>;
  signIn(input: SignInInput): Promise<AuthSession>;
  signOut(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
}
```

The UI depends only on this interface. The initial implementation is local; a future provider implementation can use a hosted authentication service.

### Order Repository

```ts
type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "payment_failed"
  | "cancelled";

interface OrderRepository {
  create(input: CreateOrderInput): Promise<Order>;
  getById(id: string): Promise<Order | null>;
  listByUser(userId: string): Promise<Order[]>;
}
```

Order records store immutable item snapshots so catalog changes do not rewrite historical orders.

### Payment Adapter

```ts
interface PaymentCapabilities {
  configured: boolean;
  methods: string[];
}

interface PaymentAdapter {
  getCapabilities(): Promise<PaymentCapabilities>;
  start(input: StartPaymentInput): Promise<PaymentStartResult>;
  getStatus(reference: string): Promise<OrderStatus>;
}
```

The local adapter reports no credential-collection capability and returns an awaiting-payment result. A production adapter will use a supported checkout API and server-verified webhook events before marking an order paid.

## Cart and Pricing Integrity

`CartItem` must include:

- `productId`
- `variantId`
- `quantity`
- Display snapshot fields used only for rendering

Checkout sends identifiers and quantities, not authoritative prices. A shared quote service resolves products and variants from `lib/data/products.ts`, confirms availability, applies shipping rules from `config/site.ts`, and produces integer-cent totals.

The quote service rejects:

- Unknown products.
- Unknown variants.
- Unavailable variants.
- Quantities below 1 or above 10.
- More than 50 total units.
- Empty carts.

Existing persisted carts require a versioned migration. Legacy entries are matched to a current variant by product ID and variant title. Entries that cannot be matched are removed and reported once through the existing toast system.

## Local Persistence

Separate versioned namespaces prevent unrelated data from corrupting one another:

- `nexus-cart`
- `nexus-auth`
- `nexus-orders`

Each stored payload contains a schema version. Parsing uses runtime validation. Invalid or outdated payloads fail closed, clear only the affected namespace, and return a recoverable customer-facing state.

Local order identifiers use UUIDs. Guest result access uses an unguessable browser-stored access token associated with the order.

## Error Handling

### Search

- Blank query: show recent categories, not an error.
- No results: preserve query and expose reset actions.
- Invalid URL parameters: ignore invalid values and use defaults.

### Authentication

- Duplicate email: field-level registration error.
- Invalid email or password: non-specific login error.
- Weak password: display the exact unmet rule.
- Corrupt storage: clear authentication state and return to signed-out state.
- Expired local session: return to login with the intended route preserved.

### Checkout

- Empty cart: redirect to cart with a shop action.
- Stale variant: identify the affected item and prevent submission.
- Changed price: refresh the quote and explain that totals were updated.
- Invalid address: keep entered values and focus the first invalid field.
- Missing payment provider in production: stop before order submission and show the approved neutral message.
- Adapter failure: retain the cart and form values, and provide a retry action.

## Accessibility

- Search uses dialog/combobox semantics and restores focus to its trigger.
- All form controls have persistent labels and associated descriptions.
- Validation errors use `aria-describedby`.
- Status changes use restrained live regions.
- Dialogs trap focus and close with Escape.
- Icon-only controls have explicit accessible names.
- Touch targets are at least 44 by 44 CSS pixels.
- New motion obeys the existing reduced-motion media query.
- Text and focus indicators meet WCAG 2.1 AA contrast.

## Performance

- Search normalization builds a reusable index once at module scope.
- Search input uses deferred rendering rather than firing network calls per keystroke.
- The global search panel is dynamically loaded when first requested.
- Product images use the existing real catalog URLs and preserve image uniqueness.
- Client components are limited to interactive boundaries.
- URL-driven shop state avoids duplicated filter state.

## Verification

### Unit Tests

- Search normalization and ranking.
- Combined query, category, and sort behavior.
- Auth registration, login, logout, duplicate email, and corrupt storage.
- Cart migration and invalid-item removal.
- Quote validation and shipping totals.
- Order status transitions and account scoping.

### Component Tests

- Search dialog focus, keyboard movement, result submission, and empty states.
- Login and registration validation.
- Account logout and empty-order state.
- Checkout stage navigation, address validation, stale-quote handling, and disabled submission.
- Production payment-provider guard.

### End-to-End Tests

- Search from header, open a product, and add it to cart.
- Register, sign out, sign in, and restore session.
- Complete guest checkout and reach an awaiting-payment result.
- Complete signed-in checkout and see the order in account history.
- Confirm no card fields appear without a live provider.
- Confirm prohibited demo and launch language does not appear.

### Quality Gates

- `npm run typecheck`
- `npm run lint`
- Unit and component test suite.
- End-to-end test suite at desktop and mobile viewports.
- `npm run build`
- Manual keyboard and responsive review.

## Future Provider Integration

The later production integration replaces:

1. `LocalAuthAdapter` with the chosen authentication provider.
2. `LocalOrderRepository` with persistent server-side storage.
3. `LocalPaymentAdapter` with the chosen gateway or processor.

For Stripe specifically, the production implementation should prefer Checkout Sessions for one-time payments, use provider-reported payment methods, and mark orders paid only from verified webhook events. Other gateways must meet the same adapter contract and server-verification rule.

## Acceptance Criteria

The design is complete when:

- Search works against all real products from both the header and shop route.
- Registration and login work locally without plaintext password storage.
- Guests and signed-in users can complete contact, delivery, and review.
- Local orders are created only as awaiting payment.
- No payment credentials are requested without a configured provider.
- The production guard prevents unconfigured checkout submission.
- Account order history displays locally created signed-in orders.
- All new surfaces match the existing Nexus design system.
- No prohibited demo, test, or launch-placeholder language is rendered.
- Type checking, linting, tests, and production build pass.
