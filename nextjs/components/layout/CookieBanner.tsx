"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem("nexus-privacy-notice-v2");
    if (consent) return;
    const timer = window.setTimeout(() => setShow(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);
  const handleDismiss = () => { localStorage.setItem("nexus-privacy-notice-v2", "acknowledged"); setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
          className="border-t border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-4">
          <div
            role="status"
            className="mx-auto flex max-w-[1400px] flex-col gap-4 sm:flex-row sm:items-center"
          >
            <p className="flex-1 text-xs leading-5 text-[var(--text-secondary)]">
              This site stores cart, account, order, and preference data in your browser. Essential hosting and Shopify image delivery may process technical request data. We do not use advertising trackers.{" "}
              <Link href="/privacy" className="text-[var(--accent)] link-underline">Read Privacy Policy</Link>
            </p>
            <button onClick={handleDismiss} className="btn-primary flex-shrink-0 rounded-sm px-6 py-2 text-xs uppercase tracking-wider">Got it</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
