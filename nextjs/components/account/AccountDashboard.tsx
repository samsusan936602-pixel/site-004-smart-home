"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { OrderHistory } from "@/components/account/OrderHistory";

export function AccountDashboard() {
  const router = useRouter();
  const { status, session, signOut } = useAuth();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/account/login?next=%2Faccount");
    }
  }, [router, status]);

  if (status === "loading" || !session) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20">
        <div className="h-72 rounded-[var(--radius-xl)] skeleton-shimmer" />
      </div>
    );
  }

  return (
    <main className="commerce-shell min-h-[calc(100vh-7rem)]">
      <div className="mx-auto max-w-5xl px-4 py-16 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Account
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-tighter text-[var(--text)] sm:text-5xl">
              Welcome, {session.user.fullName.split(" ")[0]}
            </h1>
          </div>
          <button
            type="button"
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
            className="btn-ghost inline-flex items-center justify-center gap-2"
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bezel-outer">
            <div className="bezel-inner h-full p-6">
              <UserRound size={24} className="text-[var(--accent)]" />
              <h2 className="mt-5 font-display text-xl">Profile</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-[var(--text-muted)]">Name</dt>
                  <dd className="mt-1 text-[var(--text)]">{session.user.fullName}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Email</dt>
                  <dd className="mt-1 break-all text-[var(--text)]">{session.user.email}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="bezel-outer">
            <div className="bezel-inner min-h-72 p-6">
              <h2 className="font-display text-xl">Orders</h2>
              <OrderHistory userId={session.user.id} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
