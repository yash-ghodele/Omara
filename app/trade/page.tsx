import type { Metadata } from "next";
import { ProfessionalsPreview } from "@/components/ProfessionalsPreview";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "For Professionals",
  description:
    "Fabric sampling, made-to-measure tailoring, and installation support for interior designers, boutique hotels, staging professionals, and décor resellers.",
};

export default function TradePage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-line border-b pb-10">
          <SectionTitle
            as="h1"
            eyebrow="For Professionals"
            title={siteConfig.professionalsHeadline}
          />
          <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
            {siteConfig.professionalsSubline}
          </p>
        </div>
      </Reveal>

      <div className="mt-12">
        <ProfessionalsPreview segments={siteConfig.professionalSegments} />
      </div>
    </div>
  );
}
