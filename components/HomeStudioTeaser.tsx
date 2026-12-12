"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import type { SwatchTone } from "@/content/types";
import { SWATCH_BG_CLASS } from "@/lib/swatch";

interface TeaserSwatch {
  id: string;
  label: string;
  materialNote: string;
  tone: SwatchTone;
  textureSrc: string;
  sheerNote: string;
  overlayClass: string;
}

const TEASER_SWATCHES: TeaserSwatch[] = [
  {
    id: "sheer-ivory",
    label: "Curtain fabric: sheer ivory linen",
    materialNote: "Sheer ivory linen · Soft morning light",
    tone: "ivory",
    textureSrc: "/studio/textures/sheer.webp",
    sheerNote: "Translucent daytime filter",
    overlayClass: "bg-ivory/15",
  },
  {
    id: "warm-linen",
    label: "Curtain fabric: warm oat linen",
    materialNote: "Warm oat linen · Natural weave",
    tone: "linen",
    textureSrc: "/studio/textures/linen.webp",
    sheerNote: "Gentle diffused daylight",
    overlayClass: "bg-linen/25",
  },
  {
    id: "combed-cotton",
    label: "Curtain fabric: crisp ivory cotton",
    materialNote: "Combed ivory cotton · Calm drape",
    tone: "teal-100",
    textureSrc: "/studio/textures/cotton.webp",
    sheerNote: "Soft breathable weave",
    overlayClass: "bg-teal-100/20",
  },
  {
    id: "deep-teal",
    label: "Curtain fabric: deep teal blackout",
    materialNote: "Deep teal blackout · Evening privacy",
    tone: "teal-900",
    textureSrc: "/studio/textures/blackout.webp",
    sheerNote: "Room-darkening drape",
    overlayClass: "bg-teal-900/35",
  },
  {
    id: "antique-gold",
    label: "Curtain fabric: antique gold silk-blend",
    materialNote: "Antique gold silk-blend · Festive warmth",
    tone: "gold-500",
    textureSrc: "/studio/textures/silk-blend.webp",
    sheerNote: "Subtle golden-hour sheen",
    overlayClass: "bg-gold-500/25",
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
        <div className="border-gold-500/40 bg-linen/45 relative aspect-[3/2] overflow-hidden rounded-[2px] border">
          <Image
            src="/studio/scenes/living.webp"
            alt="Omara Room Studio living room base scene"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-colors duration-200 motion-reduce:transition-none ${active.overlayClass}`}
          />
          <div className="border-gold-500/40 bg-ivory/92 absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[2px] border px-4 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="border-gold-500/50 relative h-10 w-10 shrink-0 overflow-hidden rounded-[2px] border">
                <Image
                  src={active.textureSrc}
                  alt={active.materialNote}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-charcoal text-sm font-semibold">
                  {active.materialNote.split(" · ")[0]}
                </p>
                <p className="text-stone text-xs">{active.sheerNote}</p>
              </div>
            </div>
            <span className="hidden text-[11px] font-semibold tracking-[0.12em] text-teal-900 uppercase sm:inline">
              Room Studio preview
            </span>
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
            Tap a fabric swatch to preview the texture and tone. Full layered
            curtains, sofa, rug, and Morning / Evening / Night lighting arrive
            in Room Studio.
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
                  className={`border-ivory relative h-11 w-11 overflow-hidden rounded-full border-2 transition-transform ${
                    SWATCH_BG_CLASS[swatch.tone]
                  } ${
                    isSelected
                      ? "ring-gold-500 ring-offset-ivory scale-105 ring-2 ring-offset-2"
                      : "ring-gold-500/40 ring-1 hover:scale-105"
                  }`}
                >
                  <Image
                    src={swatch.textureSrc}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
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
