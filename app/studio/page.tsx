import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { studioScenes } from "@/content/rooms";

export const metadata: Metadata = {
  title: "Room Studio",
  description:
    "Mix fabrics, switch between morning, evening and night light, and save your room look with Omara Room Studio.",
};

export default function StudioPage() {
  return (
    <PageShell
      eyebrow="Interactive Studio"
      title="Room Studio"
      description="Mix fabrics, switch the light, and save the look you love. The layered Canvas 2D visualiser and 1080×1350 share-card export arrive in Phase 3."
      phaseNote={`Phase 1 placeholder · ${studioScenes.length} typed room scenes configured (living, bedroom, dining, kids).`}
      primaryCta={{ label: "Book a home visit", href: "/book" }}
      secondaryCta={{ label: "Browse collections", href: "/collections" }}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {studioScenes.map((scene) => (
          <div
            key={scene.id}
            className="border-gold-500/40 bg-linen/35 rounded-[2px] border p-5"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Scene
            </p>
            <h2 className="font-display text-charcoal mt-2 text-2xl font-medium">
              {scene.name}
            </h2>
            <p className="text-stone mt-2 text-sm">{scene.subtitle}</p>
            <p className="text-stone mt-4 text-xs">
              Layers: {scene.layers.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
