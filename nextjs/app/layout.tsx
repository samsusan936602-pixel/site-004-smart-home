import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { OrderProvider } from "@/lib/orders/OrderProvider";
import { getCommerceMode } from "@/lib/commerce/config";
import { siteConfig } from "@/config/site";

const displayFont = Geist({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const monoFont = Geist_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Nexus — Smart Home Accessories",
  description: "Browse smart home lighting, security, sensors, controls, and power accessories with clear shipping, return, and warranty information.",
  openGraph: {
    title: "Nexus — Smart Home Accessories",
    description: "Browse smart home accessories with clear product, shipping, return, and warranty information.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <AuthProvider>
            <OrderProvider mode={getCommerceMode()}>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <CartDrawer />
              <CookieBanner />
            </OrderProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
