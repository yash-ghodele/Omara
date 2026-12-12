"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import type { SwatchTone } from "@/content/types";
import { SWATCH_BG_CLASS } from "@/lib/swatch";
import { SectionTitle } from "./SectionTitle";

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
    label: "Curtain fabric: sheer cream linen",
    materialNote: "Sheer cream linen · Soft morning light",
    tone: "offwhite",
    textureSrc: "/studio/textures/sheer.webp",
    sheerNote: "Translucent daytime filter",
    overlayClass: "bg-white/10",
  },
  {
    id: "warm-sand",
    label: "Curtain fabric: warm sand linen",
    materialNote: "Warm sand linen · Natural weave",
    tone: "sand",
    textureSrc: "/studio/textures/linen.webp",
    sheerNote: "Gentle diffused daylight",
    overlayClass: "bg-sand/20",
  },
  {
    id: "combed-cotton",
    label: "Curtain fabric: crisp combed cotton",
    materialNote: "Combed cotton · Calm drape",
    tone: "teal-50",
    textureSrc: "/studio/textures/cotton.webp",
    sheerNote: "Soft breathable weave",
    overlayClass: "bg-teal-50/15",
  },
  {
    id: "deep-teal",
    label: "Curtain fabric: deep teal blackout",
    materialNote: "Deep teal blackout · Evening privacy",
    tone: "teal",
    textureSrc: "/studio/textures/blackout.webp",
    sheerNote: "Room-darkening drape",
    overlayClass: "bg-teal/30",
  },
  {
    id: "amber-silk",
    label: "Curtain fabric: amber gold silk-blend",
    materialNote: "Amber gold silk-blend · Festive warmth",
    tone: "amber",
    textureSrc: "/studio/textures/silk-blend.webp",
    sheerNote: "Subtle warm sheen",
    overlayClass: "bg-amber/20",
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
        <div className="bg-sand relative overflow-hidden rounded-2xl p-4 md:p-6">
          <div
            aria-hidden="true"
            className="semicircle-amber -top-24 -right-24 h-64 w-64 opacity-85 md:h-80 md:w-80"
          />

          <div className="border-line bg-offwhite relative aspect-[3/2] overflow-hidden rounded-xl border">
            <Image
              src="/studio/scenes/living.webp"
              alt="OMARA Room Studio living room base scene"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-colors duration-200 motion-reduce:transition-none ${active.overlayClass}`}
            />
            <div className="border-line absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border bg-white/95 px-4 py-3 backdrop-blur-sm md:inset-x-4 md:bottom-4">
              <div className="flex items-center gap-3">
                <div className="border-line relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border">
                  <Image
                    src={active.textureSrc}
                    alt={active.materialNote}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-ink text-sm font-extrabold">
                    {active.materialNote.split(" · ")[0]}
                  </p>
                  <p className="text-stone text-xs font-medium">
                    {active.sheerNote}
                  </p>
                </div>
              </div>
              <span className="text-teal hidden text-[11px] font-extrabold tracking-[0.12em] uppercase sm:inline">
                Room Studio preview
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-5">
        <SectionTitle
          eyebrow="Room Studio teaser"
          title="See it in your room before you choose."
        />
        <p className="text-ink text-base leading-[1.65]">
          Tap a fabric swatch to preview the texture and tone. Full layered
          curtains, sofa, rug, and Morning / Evening / Night lighting arrive in
          Room Studio.
        </p>

        <div>
          <p
            id="teaser-swatch-label"
            className="text-stone text-xs font-medium"
          >
            Selected:{" "}
            <span className="text-teal font-extrabold">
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
                  className={`relative h-11 w-11 rounded-full p-[2.5px] transition-transform ${
                    isSelected
                      ? "bg-gold-gradient ring-teal scale-105 ring-2 ring-offset-2 ring-offset-white"
                      : "bg-line hover:scale-105"
                  }`}
                >
                  <span
                    className={`relative block h-full w-full overflow-hidden rounded-full border-2 border-white ${SWATCH_BG_CLASS[swatch.tone]}`}
                  >
                    <Image
                      src={swatch.textureSrc}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                  <span className="sr-only">{swatch.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Link
          href="/studio"
          className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
        >
          Open Room Studio
          <ArrowRight size={16} weight="light" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
