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
    <article className="group border-gold-500/40 bg-ivory hover:bg-linen/25 flex flex-col rounded-[2px] border transition-colors">
      <div className="relative overflow-hidden rounded-t-[2px]">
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
          className={`absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "text-ivory border-teal-900 bg-teal-900"
              : "border-gold-500/50 bg-ivory/90 hover:bg-ivory text-teal-900"
          }`}
        >
          <Heart
            size={18}
            weight={saved ? "fill" : "light"}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-stone text-xs font-medium tracking-[0.02em] capitalize">
              {item.material} &middot; {item.style}
            </p>
            <span
              title={item.colourFamily}
              aria-hidden="true"
              className={`border-gold-500/60 h-4 w-4 shrink-0 rounded-full border ${SWATCH_BG_CLASS[item.swatchTone]}`}
            />
          </div>

          <h3 className="text-charcoal mt-1.5 font-sans text-base leading-snug font-semibold">
            {item.name}
          </h3>
          <p className="text-stone mt-1 text-xs">{item.colourFamily}</p>
        </div>

        <div className="border-gold-500/30 mt-4 space-y-2 border-t pt-3">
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
              className="omara-link-underline min-h-11 py-2 text-left text-xs font-semibold tracking-[0.06em] text-teal-900 uppercase"
            >
              {saved ? "View in shortlist" : "Add to shortlist"}
            </button>

            <span className="text-stone text-xs">Get a quote</span>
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
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-teal-900/30 px-3 py-2 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100"
            >
              <Swatches size={15} weight="light" aria-hidden="true" />
              Request swatches at home
            </a>
          ) : (
            <Link
              href={`/book?swatch=${encodeURIComponent(item.id)}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-teal-900/30 px-3 py-2 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100"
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
