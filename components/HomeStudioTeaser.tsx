"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import type { SwatchTone } from "@/content/types";
import { SWATCH_BG_CLASS } from "@/lib/swatch";

interface TeaserSwatch {
  id: string;
  label: string;
  materialNote: string;
  tone: SwatchTone;
  sheerNote: string;
}

const TEASER_SWATCHES: TeaserSwatch[] = [
  {
    id: "sheer-ivory",
    label: "Curtain fabric: sheer ivory linen",
    materialNote: "Sheer ivory linen · Soft morning light",
    tone: "ivory",
    sheerNote: "Translucent daytime filter",
  },
  {
    id: "warm-linen",
    label: "Curtain fabric: warm oat linen",
    materialNote: "Warm oat linen · Natural weave",
    tone: "linen",
    sheerNote: "Gentle diffused daylight",
  },
  {
    id: "sage-mist",
    label: "Curtain fabric: soft sage cotton-linen",
    materialNote: "Soft sage blend · Calm living tone",
    tone: "teal-100",
    sheerNote: "Cool shade & crisp pleat",
  },
  {
    id: "deep-teal",
    label: "Curtain fabric: deep teal blackout",
    materialNote: "Deep teal blackout · Evening privacy",
    tone: "teal-900",
    sheerNote: "Room-darkening drape",
  },
  {
    id: "antique-gold",
    label: "Curtain fabric: antique gold silk-blend",
    materialNote: "Antique gold silk-blend · Festive warmth",
    tone: "gold-500",
    sheerNote: "Subtle golden-hour sheen",
  },
];

export function HomeStudioTeaser() {
  const [selectedId, setSelectedId] = useState<string>(TEASER_SWATCHES[0]!.id);
  const active =
    TEASER_SWATCHES.find((item) => item.id === selectedId) ??
    TEASER_SWATCHES[0]!;

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <div className="border-gold-500/40 bg-linen/45 relative aspect-[3/2] overflow-hidden rounded-[2px] border p-5 md:p-8">
          <div className="grid h-full grid-cols-12 gap-3">
            <div className="border-gold-500/40 bg-ivory/75 col-span-5 flex flex-col justify-between rounded-[2px] border p-4">
              <span className="text-stone text-[11px] font-semibold tracking-[0.14em] uppercase">
                Room backdrop
              </span>
              <p className="text-stone text-xs leading-relaxed">
                Phase 3 layered Room Studio canvas renders photorealistic
                curtains, sofa, rug &amp; bedding here.
              </p>
            </div>

            <div
              className={`border-gold-500/50 col-span-7 flex flex-col justify-between rounded-[2px] border p-5 transition-colors duration-200 motion-reduce:transition-none ${SWATCH_BG_CLASS[active.tone]} ${
                active.tone === "teal-900" ? "text-ivory" : "text-charcoal"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase opacity-80">
                  Curtain preview layer
                </span>
                <span
                  className="h-5 w-px bg-current opacity-30"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="font-display text-2xl font-medium md:text-3xl">
                  {active.materialNote.split(" · ")[0]}
                </p>
                <p className="mt-1 text-xs opacity-80">{active.sheerNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Room Studio teaser
          </p>
          <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[50px]">
            See it in your room before you choose.
          </h2>
          <p className="text-stone mt-4 text-base leading-[1.65]">
            Tap a fabric swatch to preview the drape tone. Full morning, evening
            and night lighting arrives in Room Studio.
          </p>
        </div>

        <div>
          <p
            id="teaser-swatch-label"
            className="text-charcoal text-xs font-medium"
          >
            Selected:{" "}
            <span className="font-semibold text-teal-900">
              {active.materialNote}
            </span>
          </p>

          <div
            role="radiogroup"
            aria-labelledby="teaser-swatch-label"
            className="mt-4 flex flex-wrap items-center gap-3.5"
          >
            {TEASER_SWATCHES.map((swatch) => {
              const isSelected = swatch.id === active.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={swatch.label}
                  onClick={() => setSelectedId(swatch.id)}
                  className={`border-ivory relative inline-flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform ${
                    SWATCH_BG_CLASS[swatch.tone]
                  } ${
                    isSelected
                      ? "ring-gold-500 ring-offset-ivory scale-105 ring-2 ring-offset-2"
                      : "ring-gold-500/40 ring-1 hover:scale-105"
                  }`}
                >
                  <span className="sr-only">{swatch.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Link
          href="/studio"
          className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-7 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
        >
          Open Room Studio
          <ArrowRight size={16} weight="light" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
