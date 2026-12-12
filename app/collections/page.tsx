import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CollectionsExplorer } from "@/components/CollectionsExplorer";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { categories } from "@/content/categories";
import { fabrics } from "@/content/fabrics";
import type { CategorySlug, RoomId } from "@/content/types";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore curtains, blinds, rugs, bedsheets, sofa covers and decor from OMARA Home Furnishings in Chhatrapati Sambhajinagar (Aurangabad).",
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
        <div className="border-line border-b pb-10">
          <SectionTitle
            as="h1"
            eyebrow="Collections"
            title="Curated for refined living."
          />
          <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
            Filter by room, fabric weave, colour family, or style. Save
            favourites to your shortlist and send them straight to our Jalna
            Road showroom on WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="border-line bg-offwhite text-teal inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold tracking-[0.03em] transition-colors hover:bg-teal-50"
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
