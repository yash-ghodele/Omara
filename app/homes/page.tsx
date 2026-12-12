import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Real Homes",
  description:
    "Styled rooms and furnishing installations across Chhatrapati Sambhajinagar (Aurangabad) by Omara Home Furnishings.",
};

export default function HomesPage() {
  return (
    <PageShell
      eyebrow="Real Homes"
      title="Styled in the city."
      description="Real homes, room-by-room fabric pairings, and before/after transformations across Chhatrapati Sambhajinagar (Aurangabad)."
      phaseNote="Phase 1 placeholder · Real photography and consented customer stories await OQ-10."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/homes/${project.slug}`}
            className="group border-gold-500/40 bg-linen/35 hover:bg-linen/60 rounded-[2px] border p-6 transition-colors"
          >
            <p className="text-stone text-xs font-semibold tracking-[0.14em] uppercase">
              {project.area}
            </p>
            <h2 className="font-display text-charcoal mt-2 text-2xl font-medium group-hover:text-teal-900">
              {project.title}
            </h2>
            <p className="text-stone mt-3 text-sm">{project.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-teal-900 uppercase">
              View project slot
              <ArrowRight size={14} weight="light" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
