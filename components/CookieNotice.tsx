"use client";

import Link from "next/link";
import { useConsent } from "./ConsentContext";

export function CookieNotice() {
  const { consent, loaded, accept, decline } = useConsent();

  if (!loaded || consent !== null) return null;

  return (
    <aside
      aria-label="Cookie and analytics consent"
      className="border-line text-ink fixed inset-x-4 bottom-4 z-30 max-w-md rounded-2xl border bg-white p-4 shadow-[0_12px_32px_rgba(37,36,34,0.14)] sm:right-auto sm:left-5"
    >
      <p className="text-ink text-xs leading-relaxed">
        We use optional analytics to understand how visitors explore our fabrics
        and Room Studio.{" "}
        <Link
          href="/privacy"
          className="text-teal font-extrabold underline underline-offset-2"
        >
          Privacy policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={accept}
          className="bg-teal inline-flex min-h-11 items-center rounded-full px-5 py-2 text-xs font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={decline}
          className="border-teal text-teal inline-flex min-h-11 items-center rounded-full border-[1.5px] px-5 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}
