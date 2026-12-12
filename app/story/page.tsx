import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { DrapeReveal } from "@/components/DrapeReveal";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Omara Home Furnishings brings curated fabrics, a styled showroom on Jalna Road, and in-home fitting to Chhatrapati Sambhajinagar.",
};

const BRAND_VALUES = [
  {
    title: "Touch before you choose",
    body: "Full-height drapes and styled room sets at our Jalna Road showroom let you judge light, texture, and fall in person.",
  },
  {
    title: "Tailored to your windows",
    body: "Every home has its own sills, sunlight, and proportions. We measure, stitch, and fit for your rooms rather than selling off-the-shelf guesses.",
  },
  {
    title: "Built to stay welcoming",
    body: "From breathable everyday weaves to Omara Protect stain-repellent care, furnishings are chosen for real family living.",
  },
];

export default function StoryPage() {
  const storyBody = siteConfig.showFormerBrand
    ? siteConfig.rebrandCopyWithHistory
    : siteConfig.rebrandCopy;

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 grid grid-cols-1 items-end gap-10 border-b pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Our Story
            </p>
            <h1 className="font-display text-charcoal mt-4 text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
              {siteConfig.rebrandHeadline}
            </h1>
            <p className="text-stone mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
              {storyBody}
            </p>
          </div>

          <div className="lg:col-span-5">
            <DrapeReveal immediate>
              <PlaceholderFrame
                aspect="4/5"
                tone="linen"
                label="Founder & team portrait (TODO OQ-06 / OQ-17)"
                caption="Showroom team and founder portrait slot awaiting confirmed details and shoot."
              />
            </DrapeReveal>
          </div>
        </div>
      </Reveal>

      {/* Vertical timeline */}
      <section className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Timeline
          </p>
          <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium md:text-[44px]">
            How Omara came together.
          </h2>
        </div>

        <ol className="border-gold-500/50 space-y-8 border-l pl-6 lg:col-span-8">
          {siteConfig.storyMilestones.map((milestone) => (
            <li key={milestone.phaseLabel} className="relative">
              <span
                aria-hidden="true"
                className="border-gold-500 bg-ivory absolute top-1.5 -left-[30px] h-3 w-3 rounded-full border"
              />
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                {milestone.phaseLabel}
              </p>
              <h3 className="font-display text-charcoal mt-2 text-2xl font-medium md:text-3xl">
                {milestone.title}
              </h3>
              <p className="text-stone mt-2 text-sm leading-relaxed md:text-base">
                {milestone.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Values */}
      <section className="border-gold-500/40 mt-24 border-t pt-16">
        <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
          What guides us
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND_VALUES.map((val) => (
            <div
              key={val.title}
              className="border-gold-500/40 bg-linen/30 rounded-[2px] border p-6"
            >
              <h3 className="font-display text-charcoal text-2xl font-medium">
                {val.title}
              </h3>
              <p className="text-stone mt-3 text-sm leading-relaxed">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Showroom gallery placeholders */}
      <section className="border-gold-500/40 mt-24 border-t pt-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Jalna Road, CIDCO
            </p>
            <h2 className="font-display text-charcoal mt-2 text-[32px] leading-tight font-medium md:text-[44px]">
              Inside the showroom
            </h2>
          </div>
          <Link
            href="/visit"
            className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
          >
            Visit showroom
            <ArrowRight size={15} weight="light" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <PlaceholderFrame
            aspect="3/2"
            tone="linen"
            label="Showroom gallery 01 (TODO OQ-17)"
            caption="Styled living room vignette awaiting TCU shoot."
          />
          <PlaceholderFrame
            aspect="3/2"
            tone="linen"
            label="Showroom gallery 02 (TODO OQ-17)"
            caption="Curtain drape library and hardware display awaiting shoot."
          />
          <PlaceholderFrame
            aspect="3/2"
            tone="linen"
            label="Showroom gallery 03 (TODO OQ-17)"
            caption="Bedding, quilts, and luxury rugs display awaiting shoot."
          />
        </div>
      </section>
    </div>
  );
}
