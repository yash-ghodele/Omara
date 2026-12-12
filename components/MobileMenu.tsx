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
      className="text-ivory fixed inset-0 z-50 flex flex-col justify-between bg-teal-900 px-5 py-6 sm:px-10"
    >
      <div className="border-gold-500/40 flex items-center justify-between border-b pb-4">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex min-h-11 items-center"
        >
          <BrandMark tone="light" />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="border-gold-300/50 text-ivory inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-teal-700"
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
                  className={`font-display inline-flex min-h-11 items-center text-[36px] leading-[1.15] font-medium transition-colors ${
                    active
                      ? "text-gold-300 italic"
                      : "text-ivory hover:text-gold-300"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              href="/book"
              onClick={onClose}
              className="bg-ivory hover:bg-linen inline-flex min-h-11 items-center rounded-full px-7 py-3 font-sans text-sm font-semibold tracking-wide text-teal-900 transition-colors"
            >
              Book a home visit
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose();
                openDrawer();
              }}
              className="border-gold-300/60 text-ivory inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-3 font-sans text-sm font-medium transition-colors hover:bg-teal-700"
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

      <div className="border-gold-500/40 grid grid-cols-1 gap-3 border-t pt-5 sm:grid-cols-2">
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
            className="border-gold-300/60 text-ivory inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-teal-700"
          >
            <WhatsappLogo size={18} weight="light" aria-hidden="true" />
            WhatsApp us
          </a>
        ) : (
          <Link
            href="/visit"
            onClick={onClose}
            className="border-gold-300/50 text-gold-300 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-teal-700"
          >
            <WhatsappLogo size={18} weight="light" aria-hidden="true" />
            WhatsApp (TODO OQ-05)
          </Link>
        )}

        {siteConfig.phoneHref ? (
          <a
            href={siteConfig.phoneHref}
            onClick={() => track("phone_click", { page: currentPath })}
            className="border-gold-300/60 text-ivory inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-teal-700"
          >
            <Phone size={18} weight="light" aria-hidden="true" />
            Call showroom
          </a>
        ) : (
          <Link
            href="/visit"
            onClick={onClose}
            className="border-gold-300/50 text-gold-300 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-teal-700"
          >
            <Phone size={18} weight="light" aria-hidden="true" />
            Showroom details
          </Link>
        )}
      </div>
    </div>
  );
}
