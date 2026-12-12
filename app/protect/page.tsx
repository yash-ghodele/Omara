import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "OMARA Protect",
  description:
    "At-home nano stain- and water-repellent coating for curtains and sofas in Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function ProtectPage() {
  return (
    <PageShell
      eyebrow="OMARA Protect"
      title="Fabric that stays new."
      description="An invisible nano shield on every thread. Spills bead up and wipe away; your fabric still breathes and feels the same."
      phaseNote="Phase 1 placeholder · Interactive drag-the-cup stain demo and Protect booking form arrive in Phase 3/4."
      primaryCta={{ label: "Book OMARA Protect", href: "/book" }}
      secondaryCta={{ label: "Read Protect FAQs", href: "/faq" }}
    >
      <div className="space-y-6">
        <p className="font-display text-ink text-2xl italic">
          Har dhaage pe ek invisible kavach.
        </p>

        {siteConfig.protectWarrantyYears !== null ? (
          <div className="bg-teal border-yellow/60 inline-block rounded-2xl border px-6 py-5 text-white">
            <p className="text-yellow text-xs font-extrabold tracking-[0.14em] uppercase">
              Written warranty
            </p>
            <p className="font-display mt-1 text-2xl font-medium italic">
              {siteConfig.protectWarrantyYears}-year fabric protection
            </p>
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
