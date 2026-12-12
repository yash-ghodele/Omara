import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { categories } from "@/content/categories";
import { fabrics } from "@/content/fabrics";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore curtains, blinds, rugs, bedding, sofa covers and decor from Omara Home Furnishings in Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function CollectionsPage() {
  return (
    <PageShell
      eyebrow="Collections"
      title="Curated for refined living."
      description="Explore curtains, blinds, rugs and carpets, bedsheets and quilts, sofa covers, and decor accents. Filter controls and shortlist drawer arrive in Phase 2."
      phaseNote={`Phase 1 placeholder · ${fabrics.length} typed placeholder fabric entries awaiting showroom photography (TODO OQ-13).`}
      secondaryCta={{ label: "Try Room Studio", href: "/studio" }}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/collections/${category.slug}`}
            className="group border-gold-500/40 bg-linen/40 hover:bg-linen/70 rounded-[2px] border p-6 transition-colors"
          >
            <h2 className="font-display text-charcoal text-3xl font-medium group-hover:text-teal-900">
              {category.name}
            </h2>
            <p className="text-stone mt-3 text-sm leading-relaxed">
              {category.intro}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-teal-900 uppercase">
              Explore {category.name}
              <ArrowRight size={14} weight="light" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
