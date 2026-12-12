"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, List } from "@phosphor-icons/react";
import { siteConfig } from "@/content/site";
import { BrandMark } from "./BrandMark";
import { MobileMenu } from "./MobileMenu";
import { useShortlist } from "./ShortlistContext";

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, openDrawer } = useShortlist();

  const isHomeTop = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? "text-ivory border-b border-transparent bg-transparent"
            : "border-gold-500/40 bg-ivory/95 text-charcoal border-b backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 md:px-10 lg:px-16">
          <Link
            href="/"
            aria-label={siteConfig.brandName}
            className="inline-flex min-h-11 items-center"
          >
            <BrandMark tone={isHomeTop ? "light" : "dark"} />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.primaryNav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`omara-link-underline py-2 text-sm font-medium tracking-wide transition-colors ${
                    isHomeTop
                      ? active
                        ? "text-gold-300"
                        : "text-ivory/90 hover:text-ivory"
                      : active
                        ? "text-teal-900"
                        : "text-charcoal/85 hover:text-teal-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shortlist (${items.length} items)`}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                isHomeTop
                  ? "border-ivory/40 text-ivory hover:bg-teal-700/60"
                  : "border-teal-900/25 text-teal-900 hover:bg-teal-100"
              }`}
            >
              <Heart
                size={16}
                weight={items.length > 0 ? "fill" : "light"}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Shortlist</span>
              <span className="bg-gold-500/25 rounded-full px-1.5 py-0.5 text-[11px] font-semibold">
                {items.length}
              </span>
            </button>

            <Link
              href="/book"
              className={`hidden min-h-11 items-center rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-colors sm:inline-flex ${
                isHomeTop
                  ? "bg-ivory hover:bg-linen text-teal-900"
                  : "text-ivory bg-teal-900 hover:bg-teal-700"
              }`}
            >
              Book a visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isHomeTop
                  ? "border-ivory/40 text-ivory hover:bg-teal-700/60"
                  : "border-teal-900/30 text-teal-900 hover:bg-teal-100"
              }`}
            >
              <List size={22} weight="light" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        currentPath={pathname}
      />
    </>
  );
}
