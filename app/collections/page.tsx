import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CollectionsExplorer } from "@/components/CollectionsExplorer";
import { Reveal } from "@/components/Reveal";
import { categories } from "@/content/categories";
import { fabrics } from "@/content/fabrics";
import type { CategorySlug, RoomId } from "@/content/types";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore curtains, blinds, rugs, bedsheets, sofa covers and decor from Omara Home Furnishings in Chhatrapati Sambhajinagar (Aurangabad).",
};

const VALID_ROOMS: RoomId[] = ["living", "bedroom", "dining", "kids"];

interface CollectionsPageProps {
  searchParams: Promise<{ room?: string; category?: string }>;
}

export default async function CollectionsPage({
  searchParams,
}: CollectionsPageProps) {
  const resolved = await searchParams;
  const initialRoom = VALID_ROOMS.includes(resolved.room as RoomId)
    ? (resolved.room as RoomId)
    : "all";
  const initialCategory = categories.some((c) => c.slug === resolved.category)
    ? (resolved.category as CategorySlug)
    : "all";

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Collections
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
            Curated for refined living.
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65] md:text-lg">
            Filter by room, fabric weave, colour family, or style. Save
            favourites to your shortlist and send them straight to our Jalna
            Road showroom on WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="border-gold-500/45 bg-linen/30 inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100"
              >
                {cat.name} guide
                <ArrowRight size={13} weight="light" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <h2 className="sr-only">Browse fabrics</h2>
        <CollectionsExplorer
          items={fabrics}
          initialRoom={initialRoom}
          initialCategory={initialCategory}
        />
      </div>
    </div>
  );
}
