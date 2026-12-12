import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { studioScenes, studioTextures } from "@/content/rooms";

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
      description="Mix fabrics, switch the light, and save the look you love. Base room scenes and abstract fabric textures are ready; the interactive Canvas 2D layer switcher and 1080×1350 share export arrive in Phase 3."
      phaseNote={`4 base room scenes & ${studioTextures.length} abstract fabric textures generated for Room Studio (aiGenerated: true).`}
      primaryCta={{ label: "Book a home visit", href: "/book" }}
      secondaryCta={{ label: "Browse collections", href: "/collections" }}
    >
      <div className="space-y-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {studioScenes.map((scene) => (
            <div
              key={scene.id}
              className="border-gold-500/40 bg-linen/35 overflow-hidden rounded-[2px] border"
            >
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={scene.baseImageSrc}
                  alt={`${scene.name} Room Studio base scene`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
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
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Fabric texture library
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {studioTextures.map((tex) => (
              <div
                key={tex.material}
                className="border-gold-500/40 bg-ivory overflow-hidden rounded-[2px] border"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src={tex.src}
                    alt={tex.label}
                    fill
                    sizes="(max-width: 640px) 50vw, 16vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-charcoal p-3 text-xs font-medium">
                  {tex.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
