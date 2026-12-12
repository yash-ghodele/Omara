import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Omara Protect",
  description:
    "At-home nano stain- and water-repellent coating for curtains and sofas in Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function ProtectPage() {
  return (
    <PageShell
      eyebrow="Omara Protect"
      title="Fabric that stays new."
      description="An invisible nano shield on every thread. Spills bead up and wipe away; your fabric still breathes and feels the same."
      phaseNote="Phase 1 placeholder · Interactive drag-the-cup stain demo and Protect booking form arrive in Phase 3/4."
      primaryCta={{ label: "Book Omara Protect", href: "/book" }}
      secondaryCta={{ label: "Read Protect FAQs", href: "/faq" }}
    >
      <div className="space-y-6">
        <p className="font-display text-2xl text-teal-900 italic">
          Har dhaage pe ek invisible kavach.
        </p>

        {siteConfig.protectWarrantyYears !== null ? (
          <div className="border-gold-500 text-ivory inline-block rounded-[2px] border bg-teal-900 px-6 py-4">
            <p className="text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
              Written warranty
            </p>
            <p className="font-display mt-1 text-2xl font-medium">
              {siteConfig.protectWarrantyYears}-year fabric protection
            </p>
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
