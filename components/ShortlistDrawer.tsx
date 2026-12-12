"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Trash, WhatsappLogo, X } from "@phosphor-icons/react";
import { track } from "@/lib/analytics";
import { formatShortlistSummary } from "@/lib/shortlist";
import { SWATCH_BG_CLASS } from "@/lib/swatch";
import { buildWhatsAppMessage, waLink } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";
import { useShortlist } from "./ShortlistContext";

export function ShortlistDrawer() {
  const { items, drawerOpen, closeDrawer, removeItem, clearAll } =
    useShortlist();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [waPendingNotice, setWaPendingNotice] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const summary = formatShortlistSummary(items);
  const whatsappUrl = items.length > 0 ? waLink(summary, "shortlist") : null;
  const previewMessage =
    items.length > 0 ? buildWhatsAppMessage(summary, "shortlist") : "";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch">
      <button
        type="button"
        aria-label="Close shortlist backdrop"
        onClick={closeDrawer}
        className="bg-ink/45 fixed inset-0 backdrop-blur-[1px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your shortlist"
        className="text-ink relative z-10 flex max-h-[85svh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_12px_32px_rgba(37,36,34,0.14)] md:h-full md:max-h-none md:max-w-md md:rounded-none md:rounded-l-3xl"
      >
        <div
          data-surface="dark"
          className="bg-teal flex items-center justify-between px-5 py-4 text-white md:px-6"
        >
          <div>
            <BrandMark variant="wordmark" tone="light" />
            <h2 className="font-display mt-1 text-2xl font-medium text-white italic">
              My shortlist ({items.length})
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close shortlist"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-teal-700"
          >
            <X size={20} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div aria-hidden="true" className="bg-gold-gradient h-[3px] w-full" />

        <div className="flex-1 overflow-y-auto px-5 py-5 md:px-6">
          {items.length === 0 ? (
            <div className="border-maroon bg-offwhite rounded-2xl border-[1.5px] p-6 text-center">
              <p className="font-display text-teal text-2xl font-medium italic">
                Nothing saved yet.
              </p>
              <p className="text-ink mt-2 text-sm">
                Tap the heart on any fabric in Collections to collect options
                before your showroom visit or home measurement.
              </p>
              <Link
                href="/collections"
                onClick={closeDrawer}
                className="bg-teal mt-5 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
              >
                Explore collections
                <ArrowRight size={15} weight="light" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="border-line bg-offwhite flex items-center justify-between gap-3 rounded-2xl border p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`border-line h-11 w-11 shrink-0 rounded-xl border ${SWATCH_BG_CLASS[item.swatchTone]}`}
                    />
                    <div className="min-w-0">
                      <p className="text-ink truncate text-sm font-extrabold">
                        {item.name}
                      </p>
                      <p className="text-stone mt-0.5 text-xs font-medium capitalize">
                        {[item.material, item.colourFamily]
                          .filter(Boolean)
                          .join(" · ") || "Saved look"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name} from shortlist`}
                    className="text-stone hover:bg-maroon-50 hover:text-maroon inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors"
                  >
                    <Trash size={18} weight="light" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-line space-y-3 border-t bg-white px-5 py-4 md:px-6">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  track("shortlist_send", { count: items.length });
                  track("whatsapp_click", { context: "shortlist" });
                }}
                className="bg-teal inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
              >
                <WhatsappLogo size={18} weight="light" aria-hidden="true" />
                Send shortlist on WhatsApp
              </a>
            ) : (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    track("shortlist_send", { count: items.length });
                    setWaPendingNotice((prev) => !prev);
                  }}
                  className="bg-teal inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
                >
                  <WhatsappLogo size={18} weight="light" aria-hidden="true" />
                  Send shortlist on WhatsApp
                </button>
                {waPendingNotice && (
                  <p
                    role="status"
                    className="border-line bg-offwhite text-ink rounded-xl border p-3 text-xs leading-relaxed"
                  >
                    WhatsApp number pending confirmation (TODO OQ-05). Draft
                    message ready: &ldquo;
                    {previewMessage}&rdquo;
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center gap-3">
              <Link
                href="/book"
                onClick={closeDrawer}
                className="border-teal text-teal inline-flex min-h-12 flex-1 items-center justify-center rounded-full border-[1.5px] px-5 py-2.5 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
              >
                Attach to booking
              </Link>
              <button
                type="button"
                onClick={clearAll}
                className="text-stone hover:text-ink inline-flex min-h-11 items-center justify-center px-3 text-xs font-medium underline underline-offset-4"
              >
                Clear all
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
