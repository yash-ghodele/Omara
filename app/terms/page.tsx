import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Website terms and service notes for Omara Home Furnishings, Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function TermsPage() {
  const sections = [
    {
      title: "1. Showroom visits and quotations",
      body: "Website listings, Room Studio previews, and shortlist selections help you explore colours and styles prior to a home visit. Final measurements, fabric availability, stitching specifications, and pricing are confirmed in writing after on-site measurement or showroom selection.",
    },
    {
      title: "2. Custom stitching and installation",
      body: "Made-to-measure curtains, blinds, and sofa covers are tailored to your recorded window or furniture dimensions. Turnaround windows and installation scope are confirmed on your order sheet (TODO OQ-11).",
    },
    {
      title: "3. Omara Protect service terms",
      body:
        siteConfig.protectWarrantyYears !== null
          ? `Omara Protect carries a ${siteConfig.protectWarrantyYears}-year service warranty subject to written coverage, care, and re-coating terms provided at application.`
          : "Written Omara Protect coverage, care guidelines, and warranty duration are pending confirmation from Omara (TODO OQ-03 / OQ-04) and will be published here once confirmed in writing.",
    },
    {
      title: "4. Entity details",
      body: `Business name: ${siteConfig.legalEntityName} · GSTIN: ${siteConfig.gstNumber} · ${siteConfig.area}, ${siteConfig.cityPrimary} (${siteConfig.cityLegacy}).`,
    },
  ];

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Legal
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px]">
            Terms of service.
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65]">
            Terms governing enquiries, home measurements, custom tailoring, and
            Omara Protect services.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 max-w-3xl space-y-10">
        {sections.map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="font-display text-charcoal text-2xl font-medium md:text-3xl">
              {sec.title}
            </h2>
            <p className="text-stone text-sm leading-[1.7] md:text-base">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
