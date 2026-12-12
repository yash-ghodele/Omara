"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Heart, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
import { siteConfig } from "@/content/site";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";
import { useShortlist } from "./ShortlistContext";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileMenu({ open, onClose, currentPath }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { items, openDrawer } = useShortlist();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const whatsappHref = waLink(currentPath || "home");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      data-surface="dark"
      className="bg-teal fixed inset-0 z-50 flex flex-col justify-between px-5 py-6 text-white sm:px-10"
    >
      <div className="flex items-center justify-between border-b border-white/20 pb-4">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex min-h-11 items-center"
        >
          <BrandMark variant="wordmark" tone="light" />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-teal-700"
        >
          <X size={22} weight="light" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Primary mobile" className="my-auto py-8">
        <ul className="space-y-4">
          {siteConfig.primaryNav.map((item) => {
            const active =
              currentPath === item.href ||
              (item.href !== "/" && currentPath.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="font-display hover:text-yellow inline-flex min-h-11 flex-col justify-center text-[36px] leading-[1.15] font-medium text-white italic transition-colors"
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="bg-gold-gradient mt-1 h-[3px] w-20 rounded-full"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}

          <li className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              href="/book"
              onClick={onClose}
              className="bg-gold-gradient text-ink inline-flex min-h-12 items-center rounded-full px-7 py-3 font-sans text-sm font-extrabold tracking-[0.04em] transition-opacity hover:opacity-95"
            >
              Book a home visit
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose();
                openDrawer();
              }}
              className="border-yellow text-yellow inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] px-5 py-3 font-sans text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-700"
            >
              <Heart
                size={16}
                weight={items.length > 0 ? "fill" : "light"}
                aria-hidden="true"
              />
              Shortlist ({items.length})
            </button>
          </li>
        </ul>
      </nav>

      <div className="grid grid-cols-1 gap-3 border-t border-white/20 pt-5 sm:grid-cols-2">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("whatsapp_click", {
                page: currentPath,
                context: "mobile-menu",
              })
            }
            className="border-yellow text-yellow inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-sm font-extrabold transition-colors hover:bg-teal-700"
          >
            <WhatsappLogo size={18} weight="light" aria-hidden="true" />
            WhatsApp us
          </a>
        ) : (
          <Link
            href="/visit"
            onClick={onClose}
            className="border-yellow text-yellow inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-sm font-extrabold transition-colors hover:bg-teal-700"
          >
            <WhatsappLogo size={18} weight="light" aria-hidden="true" />
            WhatsApp (TODO OQ-05)
          </Link>
        )}

        {siteConfig.phoneHref ? (
          <a
            href={siteConfig.phoneHref}
            onClick={() => track("phone_click", { page: currentPath })}
            className="border-yellow text-yellow inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-sm font-extrabold transition-colors hover:bg-teal-700"
          >
            <Phone size={18} weight="light" aria-hidden="true" />
            Call showroom
          </a>
        ) : (
          <Link
            href="/visit"
            onClick={onClose}
            className="border-yellow text-yellow inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-sm font-extrabold transition-colors hover:bg-teal-700"
          >
            <Phone size={18} weight="light" aria-hidden="true" />
            Showroom details
          </Link>
        )}
      </div>
    </div>
  );
}
