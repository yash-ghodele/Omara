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
        data-surface={isHomeTop ? "dark" : undefined}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? "border-b border-transparent bg-transparent text-white"
            : "border-line text-ink border-b bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 md:px-10 lg:px-16">
          <Link
            href="/"
            aria-label={siteConfig.brandName}
            className="inline-flex min-h-11 items-center"
          >
            <BrandMark
              variant="wordmark"
              tone={isHomeTop ? "light" : "dark"}
              priority
            />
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
                        ? "text-yellow"
                        : "text-white/95 hover:text-white"
                      : active
                        ? "text-teal font-extrabold"
                        : "text-ink/85 hover:text-teal"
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
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors ${
                isHomeTop
                  ? "bg-teal border-white/50 text-white hover:bg-teal-700"
                  : items.length > 0
                    ? "border-teal bg-teal text-white hover:bg-teal-700"
                    : "border-line text-ink bg-white hover:bg-teal-50"
              }`}
            >
              <Heart
                size={16}
                weight={items.length > 0 ? "fill" : "light"}
                aria-hidden="true"
              />
              <span className="max-sm:sr-only">Shortlist</span>{" "}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-extrabold ${
                  isHomeTop
                    ? "bg-yellow text-ink"
                    : items.length > 0
                      ? "bg-yellow text-ink"
                      : "text-teal bg-teal-50"
                }`}
              >
                {items.length}
              </span>
              <span className="sr-only"> items</span>
            </button>

            <Link
              href="/book"
              className={`hidden min-h-12 items-center rounded-full px-6 py-2.5 text-sm font-extrabold tracking-[0.04em] transition-colors sm:inline-flex ${
                isHomeTop
                  ? "border-yellow bg-teal text-yellow border-[1.5px] hover:bg-teal-700"
                  : "bg-teal text-white hover:bg-teal-700"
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
                  ? "border-white/40 text-white hover:bg-teal-700/70"
                  : "border-teal/30 text-teal hover:bg-teal-50"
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
