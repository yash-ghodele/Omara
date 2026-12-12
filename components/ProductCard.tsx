"use client";

import Link from "next/link";
import { Heart, Swatches } from "@phosphor-icons/react";
import type { FabricItem } from "@/content/types";
import { track } from "@/lib/analytics";
import { SWATCH_BG_CLASS } from "@/lib/swatch";
import { waLink } from "@/lib/whatsapp";
import { PlaceholderFrame } from "./PlaceholderFrame";
import { useShortlist } from "./ShortlistContext";

interface ProductCardProps {
  item: FabricItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const { hasItem, toggleItem, openDrawer } = useShortlist();
  const saved = hasItem(item.id);
  const swatchRequestUrl = waLink(`swatches for ${item.name}`);

  return (
    <article className="group border-line hover:bg-offwhite/60 flex flex-col rounded-2xl border bg-white p-3 transition-colors">
      <div className="relative overflow-hidden rounded-xl">
        <div className="transition-transform duration-400 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <PlaceholderFrame
            aspect="4/5"
            tone={item.swatchTone}
            label="Photo pending (OQ-13)"
            caption={item.description}
          />
        </div>

        <button
          type="button"
          onClick={() => {
            toggleItem({
              id: item.id,
              kind: "fabric",
              name: item.name,
              category: item.category,
              material: item.material,
              colourFamily: item.colourFamily,
              swatchTone: item.swatchTone,
            });
          }}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${item.name} from shortlist`
              : `Add ${item.name} to shortlist`
          }
          className={`absolute top-2.5 right-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-teal bg-teal text-white"
              : "border-line text-teal bg-white/95 hover:bg-teal-50"
          }`}
        >
          <Heart
            size={18}
            weight={saved ? "fill" : "light"}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-1 pt-4 pb-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-stone text-xs font-medium capitalize">
              {item.material} &middot; {item.style}
            </p>
            <span
              title={item.colourFamily}
              aria-hidden="true"
              className={`border-line h-4 w-4 shrink-0 rounded-full border ${SWATCH_BG_CLASS[item.swatchTone]}`}
            />
          </div>

          <h3 className="text-ink mt-1.5 font-sans text-base leading-snug font-extrabold">
            {item.name}
          </h3>
          <p className="text-stone mt-1 text-xs font-medium">
            {item.colourFamily}
          </p>
        </div>

        <div className="border-line mt-4 space-y-2 border-t pt-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (!saved) {
                  toggleItem({
                    id: item.id,
                    kind: "fabric",
                    name: item.name,
                    category: item.category,
                    material: item.material,
                    colourFamily: item.colourFamily,
                    swatchTone: item.swatchTone,
                  });
                }
                openDrawer();
              }}
              className="omara-link-underline text-teal min-h-11 py-2 text-left text-xs font-extrabold tracking-[0.04em] uppercase"
            >
              {saved ? "View in shortlist" : "Add to shortlist"}
            </button>

            <span className="text-stone text-xs font-medium">Get a quote</span>
          </div>

          {swatchRequestUrl ? (
            <a
              href={swatchRequestUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("whatsapp_click", {
                  page: "collections",
                  context: `swatches:${item.id}`,
                })
              }
              className="border-teal text-teal inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] px-3 py-2 text-xs font-extrabold tracking-[0.03em] transition-colors hover:bg-teal-50"
            >
              <Swatches size={15} weight="light" aria-hidden="true" />
              Request swatches at home
            </a>
          ) : (
            <Link
              href={`/book?swatch=${encodeURIComponent(item.id)}`}
              className="border-teal text-teal inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] px-3 py-2 text-xs font-extrabold tracking-[0.03em] transition-colors hover:bg-teal-50"
            >
              <Swatches size={15} weight="light" aria-hidden="true" />
              Request swatches at home
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
