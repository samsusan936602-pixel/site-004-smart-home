"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import type { Order } from "@/lib/commerce/types";
import { useOrders } from "@/lib/orders/OrderProvider";
import { formatUSD } from "@/lib/format";

export function OrderResult({
  orderId,
  accessToken,
}: {
  orderId: string;
  accessToken: string;
}) {
  const { getOrder } = useOrders();
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getOrder(orderId, accessToken).then((nextOrder) => {
      if (active) {
        setOrder(nextOrder);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, [accessToken, getOrder, orderId]);

  if (!loaded) {
    return (
      <main className="commerce-shell min-h-[calc(100vh-7rem)]">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <div className="h-96 rounded-[var(--radius-xl)] skeleton-shimmer" />
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="commerce-shell min-h-[calc(100vh-7rem)]">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <div className="bezel-outer">
            <div className="bezel-inner p-10 sm:p-14">
              <ShieldCheck
                size={34}
                className="mx-auto text-[var(--text-muted)]"
              />
              <h1 className="mt-6 font-display text-3xl tracking-tight">
                Order unavailable
              </h1>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--text-secondary)]">
                This order link is invalid or no longer available on this device.
              </p>
              <Link href="/shop" className="btn-primary mt-7 inline-flex">
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="commerce-shell min-h-[calc(100vh-7rem)]">
      <div className="mx-auto max-w-4xl px-4 py-16 lg:py-24">
        <div className="bezel-outer">
          <div className="bezel-inner overflow-hidden">
            <div className="border-b border-[var(--border)] p-7 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)]">
                <PackageCheck size={24} />
              </div>
              <p className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                Order {order.id.slice(0, 8).toUpperCase()}
              </p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="font-display text-4xl tracking-tighter sm:text-5xl">
                  Order created
                </h1>
                <span className="status-awaiting inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium">
                  <Clock3 size={14} />
                  Awaiting payment
                </span>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                Payment is still required before fulfillment can begin. Your
                order details are saved on this device.
              </p>
            </div>

            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_280px]">
              <div>
                <h2 className="font-display text-xl">Items</h2>
                <div className="mt-5 divide-y divide-[var(--border)]">
                  {order.lines.map((line) => (
                    <div
                      key={`${line.productId}-${line.variantId}`}
                      className="flex items-center gap-4 py-4 first:pt-0"
                    >
                      <img
                        src={line.image}
                        alt={line.title}
                        loading="lazy"
                        className="h-16 w-16 rounded-[var(--radius-sm)] bg-[var(--surface-elevated)] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-[var(--text)]">
                          {line.title}
                        </p>
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                          {line.variantTitle} · Qty {line.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-medium">
                        {formatUSD(line.lineTotal / 100)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
                  <h2 className="font-display text-lg">Order total</h2>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between text-[var(--text-secondary)]">
                      <dt>Subtotal</dt>
                      <dd>{formatUSD(order.subtotal / 100)}</dd>
                    </div>
                    <div className="flex justify-between text-[var(--text-secondary)]">
                      <dt>Shipping</dt>
                      <dd>
                        {order.shipping === 0
                          ? "Free"
                          : formatUSD(order.shipping / 100)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-[var(--border)] pt-3 font-medium text-[var(--text)]">
                      <dt>Total before tax</dt>
                      <dd>{formatUSD(order.totalBeforeTax / 100)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="text-xs text-[var(--text-muted)]">
                Order updates will use {order.contact.email}.
              </p>
              <Link
                href="/shop"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Continue shopping <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
