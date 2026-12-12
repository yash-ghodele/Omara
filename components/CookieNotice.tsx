"use client";

import Link from "next/link";
import { useConsent } from "./ConsentContext";

export function CookieNotice() {
  const { consent, loaded, accept, decline } = useConsent();

  if (!loaded || consent !== null) return null;

  return (
    <aside
      aria-label="Cookie and analytics consent"
      className="border-gold-500/40 bg-ivory text-charcoal fixed inset-x-4 bottom-4 z-30 max-w-md rounded-[2px] border p-4 shadow-md sm:right-auto sm:left-5"
    >
      <p className="text-charcoal text-xs leading-relaxed">
        We use optional analytics to understand how visitors explore our fabrics
        and Room Studio.{" "}
        <Link
          href="/privacy"
          className="font-medium text-teal-900 underline underline-offset-2"
        >
          Privacy policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={accept}
          className="text-ivory inline-flex min-h-11 items-center rounded-full bg-teal-900 px-5 py-2 text-xs font-semibold tracking-wide transition-colors hover:bg-teal-700"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={decline}
          className="inline-flex min-h-11 items-center rounded-full border border-teal-900/40 px-5 py-2 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}
