import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { BrandMark } from "@/components/BrandMark";
import { DrapeReveal } from "@/components/DrapeReveal";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { StripeDivider } from "@/components/StripeDivider";
import { ValueCard } from "@/components/ValueCard";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "OMARA is a premium interior décor brand in Chhatrapati Sambhajinagar offering curated curtains, bedding, carpets, and in-home finishing.",
};

export default function StoryPage() {
  const storyBody = siteConfig.showFormerBrand
    ? siteConfig.rebrandCopyWithHistory
    : siteConfig.rebrandCopy;

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-line grid grid-cols-1 items-end gap-10 border-b pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BrandMark variant="primary" tone="dark" priority />
            <SectionTitle
              as="h1"
              eyebrow={siteConfig.eyebrowPositioning}
              title={siteConfig.rebrandHeadline}
              className="mt-6"
            />
            <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
              {siteConfig.aboutOfficial}
            </p>
            <p className="text-stone mt-4 max-w-2xl text-sm leading-[1.65] md:text-base">
              {storyBody}
            </p>
          </div>

          <div className="lg:col-span-5">
            <DrapeReveal immediate>
              <PlaceholderFrame
                aspect="4/5"
                tone="sand"
                label="Founder & team portrait (TODO OQ-06 / OQ-17)"
                caption="Showroom team and founder portrait slot awaiting confirmed details and shoot."
              />
            </DrapeReveal>
          </div>
        </div>
      </Reveal>

      {/* Official Vision, Mission & We Strive To with double stripe */}
      <section className="mt-20 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-10 lg:col-span-6">
          <div>
            <SectionTitle title="Brand Vision" />
            <p className="text-ink mt-5 text-base leading-[1.65] md:text-lg">
              {siteConfig.visionOfficial}
            </p>
          </div>

          <div>
            <SectionTitle title="Brand Mission" />
            <p className="text-ink mt-5 text-base leading-[1.65] md:text-lg">
              {siteConfig.missionOfficial}
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-1">
          <StripeDivider />
        </div>

        <div className="lg:col-span-5">
          <SectionTitle title="We Strive To" />
          <ul className="divide-line border-line mt-6 divide-y border-y">
            {siteConfig.striveToList.map((item) => (
              <li
                key={item}
                className="text-ink py-4 text-base leading-[1.6] md:text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Official Values cards */}
      <section className="border-line mt-24 border-t pt-16">
        <SectionTitle eyebrow="Values" title="Brand Values" />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.valuesOfficial.map((val) => (
            <ValueCard key={val.title} title={val.title} line={val.line} />
          ))}
        </div>
      </section>

      {/* Timeline with double stripe */}
      <section className="border-line mt-24 border-t pt-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle eyebrow="Timeline" title="How OMARA came together." />
          </div>

          <div className="flex justify-center lg:col-span-1">
            <StripeDivider />
          </div>

          <ol className="space-y-8 lg:col-span-7">
            {siteConfig.storyMilestones.map((milestone) => (
              <li
                key={milestone.phaseLabel}
                className="border-line bg-offwhite rounded-2xl border p-6"
              >
                <p className="text-teal text-xs font-extrabold tracking-[0.12em] uppercase">
                  {milestone.phaseLabel}
                </p>
                <h3 className="font-display text-teal mt-2 text-2xl font-medium italic md:text-3xl">
                  {milestone.title}
                </h3>
                <p className="text-ink mt-2 text-sm leading-relaxed md:text-base">
                  {milestone.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Showroom gallery placeholders */}
      <section className="border-line mt-24 border-t pt-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Jalna Road, CIDCO"
            title="Inside the showroom"
          />
          <Link
            href="/visit"
            className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
          >
            Visit showroom
            <ArrowRight size={15} weight="light" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <PlaceholderFrame
            aspect="3/2"
            tone="sand"
            label="Showroom gallery 01 (TODO OQ-17)"
            caption="Styled living room vignette awaiting TCU shoot."
          />
          <PlaceholderFrame
            aspect="3/2"
            tone="sand"
            label="Showroom gallery 02 (TODO OQ-17)"
            caption="Curtain drape library and hardware display awaiting shoot."
          />
          <PlaceholderFrame
            aspect="3/2"
            tone="sand"
            label="Showroom gallery 03 (TODO OQ-17)"
            caption="Bedding, quilts, and luxury rugs display awaiting shoot."
          />
        </div>
      </section>
    </div>
  );
}
