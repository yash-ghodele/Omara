import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/components/ConsentContext";
import { CookieNotice } from "@/components/CookieNotice";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { ShortlistProvider } from "@/components/ShortlistContext";
import { ShortlistDrawer } from "@/components/ShortlistDrawer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { siteConfig } from "@/content/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.brandName} | ${siteConfig.cityPrimary} (${siteConfig.cityLegacy})`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: `${siteConfig.tagline} ${siteConfig.subline}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-ivory text-charcoal min-h-screen font-sans antialiased">
        <ConsentProvider>
          <ShortlistProvider>
            <MotionProvider>
              <a
                href="#main-content"
                className="focus:bg-ivory sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-teal-900"
              >
                Skip to content
              </a>
              <Header />
              <main id="main-content" className="min-h-screen">
                {children}
              </main>
              <Footer />
              <WhatsAppFab />
              <ShortlistDrawer />
              <CookieNotice />
            </MotionProvider>
          </ShortlistProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
