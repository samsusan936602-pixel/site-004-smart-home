"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, Search, UserRound } from "lucide-react";
import { useCart, cartCount } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthProvider";

const SearchDialog = dynamic(
  () => import("@/components/search/SearchDialog").then((module) => module.SearchDialog),
  { ssr: false },
);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const setCart = useUI((s) => s.setCart);
  const searchOpen = useUI((s) => s.searchOpen);
  const setSearch = useUI((s) => s.setSearch);
  const { status: authStatus, session } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-[var(--bg)] border-b border-[var(--border)] text-center py-2 text-xs tracking-widest uppercase text-[var(--text-secondary)]">
        <span className="text-[var(--accent)] font-bold">FREE U.S. SHIPPING</span> on orders over $50 —{" "}
        <Link href="/shop" className="link-underline text-[var(--text)]">Shop Now</Link>
      </div>
      <header className={cn("transition-all duration-300", scrolled ? "glass-panel shadow-lg" : "bg-[var(--bg)]")}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button
              className="lg:hidden text-[var(--text)]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link href="/" className="font-display text-2xl lg:text-3xl tracking-wider text-[var(--text)] hover:text-[var(--accent)] transition-colors">
              Nexus
            </Link>
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors link-underline">
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearch(true)}
                className="text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                aria-label="Search products"
                aria-expanded={searchOpen}
              >
                <Search size={20} />
              </button>
              <Link
                href="/account"
                className="text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                aria-label={
                  authStatus === "authenticated"
                    ? `Open ${session?.user.fullName.split(" ")[0]}'s account`
                    : "Sign in or create account"
                }
              >
                <UserRound size={20} />
              </Link>
              <button onClick={() => setCart(true)} className="relative text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors" aria-label={`Open cart (${count} items)`}>
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{count}</span>
                )}
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              id="mobile-navigation"
              className="lg:hidden overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]">
              <nav className="flex flex-col p-4 gap-2" aria-label="Mobile navigation">
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); setSearch(true); }}
                  className="flex items-center gap-3 py-3 px-4 text-left text-sm uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--surface)] rounded-lg transition-all"
                >
                  <Search size={18} /> Search
                </button>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3 px-4 text-sm uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--surface)] rounded-lg transition-all"
                >
                  <UserRound size={18} /> Account
                </Link>
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                    className="py-3 px-4 text-sm uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--surface)] rounded-lg transition-all">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearch(false)} />
    </div>
  );
}
