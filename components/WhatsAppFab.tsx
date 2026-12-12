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
        data-surface="dark"
        className={`bg-teal hover:ring-yellow fixed right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_12px_32px_rgba(37,36,34,0.14)] transition-all duration-300 hover:bg-teal-700 hover:ring-2 ${offsetBottom}`}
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
          className="border-line text-ink max-w-xs rounded-2xl border bg-white p-3.5 text-xs shadow-[0_12px_32px_rgba(37,36,34,0.14)]"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="leading-relaxed">
              WhatsApp number pending confirmation (TODO OQ-05). You can leave a
              request via{" "}
              <Link href="/book" className="text-teal font-extrabold underline">
                Book a visit
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Dismiss WhatsApp notice"
              className="text-stone hover:text-ink inline-flex h-8 w-8 shrink-0 items-center justify-center"
            >
              <X size={16} weight="light" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        data-surface="dark"
        onClick={() => {
          track("whatsapp_click", { page: pathname, context: pageContext });
          setNoticeOpen((prev) => !prev);
        }}
        aria-label={`WhatsApp enquiry for ${pageContext}`}
        aria-expanded={noticeOpen}
        className="bg-teal hover:ring-yellow inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_12px_32px_rgba(37,36,34,0.14)] transition-all hover:bg-teal-700 hover:ring-2"
      >
        <WhatsappLogo size={26} weight="light" aria-hidden="true" />
      </button>
    </div>
  );
}
