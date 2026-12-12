import type { Metadata } from "next";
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
import { lato, playfair } from "./fonts";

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
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="text-ink min-h-screen bg-white font-sans antialiased">
        <ConsentProvider>
          <ShortlistProvider>
            <MotionProvider>
              <a
                href="#main-content"
                className="focus:text-teal sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-extrabold"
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
