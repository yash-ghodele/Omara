"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react";
import type { ProfessionalSegment } from "@/content/types";

interface ProfessionalsPreviewProps {
  segments: ProfessionalSegment[];
}

export function ProfessionalsPreview({ segments }: ProfessionalsPreviewProps) {
  const [activeId, setActiveId] = useState<ProfessionalSegment["id"]>(
    segments[0]!.id
  );
  const current = segments.find((s) => s.id === activeId) ?? segments[0]!;

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Professional partner types"
        className="flex flex-wrap gap-2.5"
      >
        {segments.map((seg) => {
          const active = seg.id === current.id;
          return (
            <button
              key={seg.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(seg.id)}
              className={`min-h-11 rounded-full border px-5 py-2.5 text-xs font-extrabold tracking-[0.04em] transition-colors md:text-sm ${
                active
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-offwhite text-ink hover:bg-teal-50"
              }`}
            >
              {seg.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="border-maroon bg-offwhite grid grid-cols-1 gap-8 rounded-2xl border-[1.5px] p-6 md:p-10 lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-6">
          <p className="text-teal text-xs font-extrabold tracking-[0.12em] uppercase">
            Partner focus
          </p>
          <h2 className="font-display text-maroon text-3xl font-medium italic md:text-4xl">
            {current.label}
          </h2>
          <p className="text-ink text-base leading-[1.65]">{current.summary}</p>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <p className="text-teal text-xs font-extrabold tracking-[0.12em] uppercase">
            Key benefits
          </p>
          <ul className="space-y-3">
            {current.benefits.map((benefit) => (
              <li
                key={benefit}
                className="text-ink flex items-start gap-3 text-sm md:text-base"
              >
                <span className="bg-teal text-yellow mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Check size={14} weight="bold" aria-hidden="true" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="border-line border-t pt-5">
            <p className="text-stone text-xs font-medium">
              Full enquiry form with &ldquo;You are…&rdquo; selector launches in
              Phase 4.
            </p>
            <Link
              href={`/book?audience=${current.id}`}
              className="bg-teal mt-3 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
            >
              Schedule a showroom briefing
              <ArrowRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
