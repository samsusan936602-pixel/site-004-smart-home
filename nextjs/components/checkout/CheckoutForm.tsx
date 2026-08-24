"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, LockKeyhole, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type {
  CartInput,
  CheckoutContact,
  CheckoutQuote,
  ShippingAddress,
  ShippingMethod,
} from "@/lib/commerce/types";
import {
  checkoutContactSchema,
  shippingAddressSchema,
} from "@/lib/commerce/schemas";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useOrders } from "@/lib/orders/OrderProvider";
import { useCart } from "@/lib/store/cart";
import { siteConfig } from "@/config/site";
import { Input } from "@/components/ui/input";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";
import { NoticeAtCollection } from "@/components/privacy/NoticeAtCollection";

type CheckoutStage = "contact" | "delivery" | "review";

const stages: { value: CheckoutStage; label: string }[] = [
  { value: "contact", label: "Contact" },
  { value: "delivery", label: "Delivery" },
  { value: "review", label: "Review" },
];

const emptyContact: CheckoutContact = {
  email: "",
  fullName: "",
  phone: "",
};
const emptyAddress: ShippingAddress = {
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "US",
};

export function CheckoutForm({
  initialItems,
}: {
  initialItems: CartInput[];
}) {
  const router = useRouter();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { session } = useAuth();
  const { capabilities, createOrder } = useOrders();
  const items = useCart((state) => state.items);
  const replaceAll = useCart((state) => state.replaceAll);
  const clearCart = useCart((state) => state.clear);
  const { showToast } = useToast();
  const [stage, setStage] = useState<CheckoutStage>("contact");
  const [contact, setContact] = useState<CheckoutContact>(emptyContact);
  const [address, setAddress] =
    useState<ShippingAddress>(emptyAddress);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [prefilled, setPrefilled] = useState(false);
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);

  useEffect(() => {
    if (session && !prefilled) {
      setContact((current) => ({
        ...current,
        fullName: current.fullName || session.user.fullName,
        email: current.email || session.user.email,
      }));
      setPrefilled(true);
    }
  }, [prefilled, session]);

  function collectErrors(error: {
    issues: { path: PropertyKey[]; message: string }[];
  }) {
    const nextErrors: Record<string, string> = {};
    for (const issue of error.issues) {
      const key = String(issue.path[0]);
      if (!nextErrors[key]) nextErrors[key] = issue.message;
    }
    setErrors(nextErrors);
    requestAnimationFrame(() => {
      const first = document.querySelector<HTMLElement>(
        "[aria-invalid='true']",
      );
      first?.focus();
    });
  }

  function goToStage(next: CheckoutStage) {
    setErrors({});
    setFormError("");
    if (next !== "review") setAcceptedPolicies(false);
    setStage(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function continueFromContact(event: FormEvent) {
    event.preventDefault();
    const result = checkoutContactSchema.safeParse(contact);
    if (!result.success) {
      collectErrors(result.error);
      return;
    }
    setContact(result.data);
    goToStage("delivery");
  }

  async function continueFromDelivery(event: FormEvent) {
    event.preventDefault();
    const result = shippingAddressSchema.safeParse(address);
    if (!result.success) {
      collectErrors(result.error);
      return;
    }
    setAddress(result.data);
    setErrors({});
    setFormError("");
    setIsRefreshing(true);
    try {
      const response = await fetch("/api/checkout/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: initialItems,
          shippingMethod,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(
          payload.error?.message ||
          "We couldn’t refresh your order total.",
        );
      }
      const canonicalQuote = payload.quote as CheckoutQuote;
      setQuote(canonicalQuote);
      replaceAll(canonicalQuote.lines.map((line) => ({
        productId: line.productId,
        variantId: line.variantId,
        variantTitle: line.variantTitle,
        title: line.title,
        price: line.unitPrice / 100,
        image: line.image,
        quantity: line.quantity,
      })));
      goToStage("review");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "We couldn’t refresh your order total.",
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  function createLocalOrder() {
    if (!quote || !capabilities?.configured) {
      setFormError("Checkout is temporarily unavailable.");
      return;
    }
    setFormError("");
    startTransition(async () => {
      try {
        const order = await createOrder({
          userId: session?.user.id || null,
          contact,
          shippingAddress: address,
          quote,
        });
        clearCart();
        router.push(
          `/checkout/result/${order.id}?access=${encodeURIComponent(order.accessToken)}`,
        );
      } catch (error) {
        setFormError(
          error instanceof Error
            ? error.message
            : "We couldn’t create your order.",
        );
        showToast("Your cart has been kept. Please try again.", "error");
      }
    });
  }

  return (
    <div className="commerce-shell">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Checkout details
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tighter text-[var(--text)] sm:text-5xl">
          Checkout
        </h1>
        <div className="mt-7 grid max-w-2xl grid-cols-3 gap-2">
          {stages.map((item, index) => {
            const currentIndex = stages.findIndex(
              (candidate) => candidate.value === stage,
            );
            const complete = index < currentIndex;
            return (
              <div
                key={item.value}
                className={`flex items-center gap-2 border-t pt-3 text-xs uppercase tracking-wider ${
                  item.value === stage
                    ? "checkout-step-active"
                    : complete
                      ? "border-[var(--success)] text-[var(--success)]"
                      : "border-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                <span className="grid h-5 w-5 place-items-center rounded-full border border-current text-[10px]">
                  {complete ? <Check size={11} /> : index + 1}
                </span>
                {item.label}
              </div>
            );
          })}
        </div>
      </div>

      {capabilities && !capabilities.configured ? (
        <div
          role="status"
          className="mb-6 flex items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--warning)]/30 bg-[var(--warning)]/5 p-4 text-sm text-[var(--text-secondary)]"
        >
          <LockKeyhole size={18} className="text-[var(--warning)]" />
          Checkout is temporarily unavailable.
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="bezel-outer h-fit">
          <motion.div
            key={stage}
            className="bezel-inner p-5 sm:p-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          >
            {stage === "contact" ? (
              <form onSubmit={continueFromContact} noValidate>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-2xl text-[var(--text)] outline-none"
                >
                  Contact information
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  We’ll use these details for order updates.
                </p>
                <NoticeAtCollection context="checkout" />
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <CheckoutField
                    label="Email"
                    name="email"
                    type="email"
                    value={contact.email}
                    error={errors.email}
                    autoComplete="email"
                    onChange={(value) =>
                      setContact((current) => ({ ...current, email: value }))
                    }
                  />
                  <CheckoutField
                    label="Full name"
                    name="fullName"
                    value={contact.fullName}
                    error={errors.fullName}
                    autoComplete="name"
                    onChange={(value) =>
                      setContact((current) => ({ ...current, fullName: value }))
                    }
                  />
                  <div className="sm:col-span-2">
                    <CheckoutField
                      label="Phone"
                      name="phone"
                      type="tel"
                      value={contact.phone}
                      error={errors.phone}
                      autoComplete="tel"
                      onChange={(value) =>
                        setContact((current) => ({ ...current, phone: value }))
                      }
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                  Continue to delivery
                </button>
              </form>
            ) : null}

            {stage === "delivery" ? (
              <form onSubmit={continueFromDelivery} noValidate>
                <button
                  type="button"
                  onClick={() => goToStage("contact")}
                  className="mb-5 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <ChevronLeft size={15} /> Back to contact
                </button>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-2xl text-[var(--text)] outline-none"
                >
                  Delivery address
                </h2>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <CheckoutField
                      label="Address line 1"
                      name="line1"
                      value={address.line1}
                      error={errors.line1}
                      autoComplete="address-line1"
                      onChange={(value) =>
                        setAddress((current) => ({ ...current, line1: value }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <CheckoutField
                      label="Address line 2"
                      name="line2"
                      value={address.line2}
                      error={errors.line2}
                      autoComplete="address-line2"
                      optional
                      onChange={(value) =>
                        setAddress((current) => ({ ...current, line2: value }))
                      }
                    />
                  </div>
                  <CheckoutField
                    label="City"
                    name="city"
                    value={address.city}
                    error={errors.city}
                    autoComplete="address-level2"
                    onChange={(value) =>
                      setAddress((current) => ({ ...current, city: value }))
                    }
                  />
                  <CheckoutField
                    label="State or region"
                    name="region"
                    value={address.region}
                    error={errors.region}
                    autoComplete="address-level1"
                    onChange={(value) =>
                      setAddress((current) => ({ ...current, region: value }))
                    }
                  />
                  <CheckoutField
                    label="Postal code"
                    name="postalCode"
                    value={address.postalCode}
                    error={errors.postalCode}
                    autoComplete="postal-code"
                    onChange={(value) =>
                      setAddress((current) => ({ ...current, postalCode: value }))
                    }
                  />
                  <div>
                    <label htmlFor="country" className="mb-2 block text-sm font-medium">
                      Country
                    </label>
                    <select
                      id="country"
                      value={address.country}
                      disabled
                      className="input-brand h-11 w-full"
                    >
                      <option value="US">United States</option>
                    </select>
                    <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                      Shipping is currently available to U.S. addresses only.
                    </p>
                  </div>
                </div>

                <fieldset className="mt-8">
                  <legend className="text-sm font-medium">Shipping method</legend>
                  <div className="mt-3 grid gap-3">
                    {([
                      ["standard", "Standard", siteConfig.shipping.standardRate],
                      ["expedited", "Expedited", siteConfig.shipping.expeditedRate],
                      ["overnight", "Overnight", siteConfig.shipping.overnightRate],
                    ] as const).map(([value, label, rate]) => (
                      <label
                        key={value}
                        className={`flex cursor-pointer items-center justify-between rounded-[var(--radius-sm)] border p-4 ${
                          shippingMethod === value
                            ? "border-[var(--accent)] bg-[var(--accent-glow)]"
                            : "border-[var(--border)]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={value}
                            checked={shippingMethod === value}
                            onChange={() => setShippingMethod(value)}
                          />
                          <span>{label}</span>
                        </span>
                        <span className="text-sm text-[var(--text-secondary)]">
                          {value === "standard"
                            ? `Free over ${formatUSD(siteConfig.shipping.freeThreshold)}`
                            : formatUSD(rate)}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {formError ? (
                  <p role="alert" className="field-error mt-5">{formError}</p>
                ) : null}
                <button
                  type="submit"
                  disabled={isRefreshing}
                  className="btn-primary mt-8 w-full disabled:opacity-50 sm:w-auto"
                >
                  {isRefreshing ? "Refreshing total…" : "Review order"}
                </button>
              </form>
            ) : null}

            {stage === "review" && quote ? (
              <div>
                <button
                  type="button"
                  onClick={() => goToStage("delivery")}
                  className="mb-5 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <ChevronLeft size={15} /> Edit delivery
                </button>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-2xl text-[var(--text)] outline-none"
                >
                  Review order
                </h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <ReviewCard
                    title="Contact"
                    lines={[contact.fullName, contact.email, contact.phone]}
                    onEdit={() => goToStage("contact")}
                  />
                  <ReviewCard
                    title="Delivery"
                    lines={[
                      address.line1,
                      address.line2,
                      `${address.city}, ${address.region} ${address.postalCode}`,
                    ].filter(Boolean)}
                    onEdit={() => goToStage("delivery")}
                  />
                </div>
                <div className="mt-6 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                  <div className="flex items-start gap-3">
                    <LockKeyhole size={18} className="mt-0.5 text-[var(--accent)]" />
                    <div>
                      <p className="text-sm font-medium">Payment follows order creation</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                        No payment credentials are collected here. This order will remain awaiting payment.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                  <div className="flex items-start gap-3">
                    <RotateCcw size={18} className="mt-0.5 text-[var(--accent)]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium">Return terms</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                        Eligible returns must be requested within 7 calendar days
                        after delivery. A $7.95 return-shipping charge is deducted
                        from approved non-defective returns; exclusions and
                        condition requirements apply.
                      </p>
                    </div>
                  </div>
                </div>
                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border)] p-4 text-sm text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={acceptedPolicies}
                    onChange={(event) =>
                      setAcceptedPolicies(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 flex-shrink-0 accent-[var(--accent)]"
                  />
                  <span>
                    I have reviewed and agree to the{" "}
                    <Link href="/terms">Terms of Service</Link>,{" "}
                    <Link href="/shipping">Shipping Policy</Link>,{" "}
                    <Link href="/returns">Return Policy</Link>, and{" "}
                    <Link href="/refund">Refund Policy</Link>.
                  </span>
                </label>
                {formError ? (
                  <p role="alert" className="field-error mt-5">{formError}</p>
                ) : null}
                <button
                  type="button"
                  disabled={
                    isPending ||
                    !capabilities?.configured ||
                    !acceptedPolicies
                  }
                  onClick={createLocalOrder}
                  className="btn-primary mt-8 w-full py-4 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? "Creating order…" : "Create order"}
                </button>
              </div>
            ) : null}
          </motion.div>
        </div>

        <OrderSummary items={items} quote={quote} />
      </div>
    </div>
  );
}

function CheckoutField({
  label,
  name,
  type = "text",
  value,
  error,
  autoComplete,
  optional,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  autoComplete?: string;
  optional?: boolean;
  onChange: (value: string) => void;
}) {
  const errorId = `${name}-checkout-error`;
  return (
    <div>
      <label htmlFor={name} className="mb-2 flex items-center justify-between text-sm font-medium">
        <span>{label}</span>
        {optional ? (
          <span className="text-xs font-normal text-[var(--text-muted)]">Optional</span>
        ) : null}
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={error ? "border-[var(--danger)]" : ""}
      />
      {error ? (
        <p id={errorId} className="field-error mt-1.5">{error}</p>
      ) : null}
    </div>
  );
}

function ReviewCard({
  title,
  lines,
  onEdit,
}: {
  title: string;
  lines: string[];
  onEdit: () => void;
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-[var(--border)] p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs text-[var(--accent)] hover:text-[var(--accent-hover)]"
        >
          Edit
        </button>
      </div>
      <div className="mt-3 space-y-1 text-sm text-[var(--text-secondary)]">
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
    </div>
  );
}
