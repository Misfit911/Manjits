import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans } from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import { CartProvider } from "@/context/CartContext";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const siteDescription =
  "Demonstration online trade counter for Manjits Limited, an independent builders and plumbers merchant in Moseley, Birmingham.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Manjits Limited | Builders & Plumbers Merchant",
    template: "%s | Manjits Limited",
  },
  description: siteDescription,
  openGraph: {
    title: "Manjits Limited | Builders & Plumbers Merchant",
    description: siteDescription,
    siteName: "Manjits Limited",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
        >
          Skip to main content
        </a>
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
