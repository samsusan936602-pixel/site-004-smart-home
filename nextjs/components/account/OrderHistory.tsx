"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock3, PackageOpen } from "lucide-react";
import type { Order } from "@/lib/commerce/types";
import { useOrders } from "@/lib/orders/OrderProvider";
import { formatUSD } from "@/lib/format";

export function OrderHistory({ userId }: { userId: string }) {
  const { listOrders, revision } = useOrders();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    let active = true;
    listOrders(userId).then((nextOrders) => {
      if (active) setOrders(nextOrders);
    });
    return () => {
      active = false;
    };
  }, [listOrders, revision, userId]);

  if (!orders) {
    return <div className="mt-6 h-48 rounded-[var(--radius-md)] skeleton-shimmer" />;
  }

  if (orders.length === 0) {
    return (
      <div className="grid min-h-52 place-items-center text-center">
        <div>
          <PackageOpen
            size={26}
            className="mx-auto text-[var(--text-muted)]"
          />
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            No orders yet.
          </p>
          <Link href="/shop" className="btn-primary mt-5 inline-flex">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 divide-y divide-[var(--border)]">
      {orders.map((order) => (
        <Link
          key={order.id}
          href={`/checkout/result/${order.id}?access=${encodeURIComponent(order.accessToken)}`}
          className="group grid gap-3 py-5 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {order.id.slice(0, 8)}
              </p>
              <span className="status-awaiting inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider">
                <Clock3 size={11} /> Awaiting payment
              </span>
            </div>
            <p className="mt-2 truncate text-sm text-[var(--text)]">
              {order.lines.map((line) => line.title).join(", ")}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {new Intl.DateTimeFormat("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }).format(new Date(order.createdAt))}
            </p>
          </div>
          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <span className="text-sm font-medium text-[var(--text)]">
              {formatUSD(order.totalBeforeTax / 100)}
            </span>
            <ArrowUpRight
              size={17}
              className="text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--accent)]"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
