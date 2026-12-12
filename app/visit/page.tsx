import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Visit Showroom",
  description:
    "Visit the Omara Home Furnishings showroom on Jalna Road, CIDCO, Chhatrapati Sambhajinagar (Aurangabad) to feel styled room sets.",
};

export default function VisitPage() {
  return (
    <PageShell
      eyebrow="Showroom"
      title="Come feel the fabrics."
      description={`Our showroom on ${siteConfig.area}, ${siteConfig.cityPrimary} (${siteConfig.cityLegacy}) has room sets styled to touch, sit in and imagine.`}
      phaseNote="Phase 1 placeholder · Exact street address, Google Maps pin, parking, hours, and phone await OQ-05."
      primaryCta={{ label: "Book a home visit", href: "/book" }}
      secondaryCta={{ label: "Explore collections", href: "/collections" }}
    >
      <dl className="border-gold-500/40 bg-linen/35 grid grid-cols-1 gap-6 rounded-[2px] border p-6 md:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Address
          </dt>
          <dd className="text-charcoal mt-2 text-sm">
            {siteConfig.area}, {siteConfig.cityPrimary} ({siteConfig.cityLegacy}
            )
          </dd>
          <dd className="text-stone mt-1 text-xs">
            {siteConfig.streetAddress}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Opening hours
          </dt>
          <dd className="text-stone mt-2 text-xs">{siteConfig.hours}</dd>
          <dd className="text-stone mt-1 text-xs">{siteConfig.weeklyOff}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Contact
          </dt>
          <dd className="text-stone mt-2 text-xs">{siteConfig.phoneDisplay}</dd>
          <dd className="text-stone mt-1 text-xs">{siteConfig.email}</dd>
        </div>
      </dl>
    </PageShell>
  );
}
