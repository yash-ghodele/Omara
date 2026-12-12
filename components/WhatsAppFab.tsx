"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsappLogo, X } from "@phosphor-icons/react";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { useConsent } from "./ConsentContext";

function labelFromPath(pathname: string): string {
  if (pathname === "/") return "Home";
  const cleaned = pathname.replace(/^\//, "").replaceAll("/", " · ");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function WhatsAppFab() {
  const pathname = usePathname() || "/";
  const { consent, loaded } = useConsent();
  const [noticeOpen, setNoticeOpen] = useState(false);

  const pageContext = labelFromPath(pathname);
  const href = waLink(pageContext);
  const offsetBottom =
    loaded && consent === null ? "bottom-40 sm:bottom-28" : "bottom-6";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          track("whatsapp_click", { page: pathname, context: pageContext })
        }
        aria-label={`Chat on WhatsApp about ${pageContext}`}
        className={`border-gold-500/60 text-ivory fixed right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border bg-teal-900 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-teal-700 ${offsetBottom}`}
      >
        <WhatsappLogo size={26} weight="light" aria-hidden="true" />
      </a>
    );
  }

  return (
    <div
      className={`fixed right-5 z-30 flex flex-col items-end gap-2 ${offsetBottom}`}
    >
      {noticeOpen && (
        <div
          role="status"
          className="border-gold-500/40 bg-ivory text-charcoal max-w-xs rounded-[2px] border p-3 text-xs shadow-md"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="leading-relaxed">
              WhatsApp number pending confirmation (TODO OQ-05). You can leave a
              request via{" "}
              <Link
                href="/book"
                className="font-semibold text-teal-900 underline"
              >
                Book a visit
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Dismiss WhatsApp notice"
              className="text-stone hover:text-charcoal inline-flex h-8 w-8 shrink-0 items-center justify-center"
            >
              <X size={16} weight="light" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          track("whatsapp_click", { page: pathname, context: pageContext });
          setNoticeOpen((prev) => !prev);
        }}
        aria-label={`WhatsApp enquiry for ${pageContext}`}
        aria-expanded={noticeOpen}
        className="border-gold-500/60 text-ivory inline-flex h-14 w-14 items-center justify-center rounded-full border bg-teal-900 shadow-lg transition-colors hover:bg-teal-700"
      >
        <WhatsappLogo size={26} weight="light" aria-hidden="true" />
      </button>
    </div>
  );
}
