import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Accordion } from "@/components/Accordion";
import { Reveal } from "@/components/Reveal";
import { faqGroupLabels, faqs } from "@/content/faqs";
import type { FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers on ordering, home measurement, custom stitching, fabrics, Omara Protect, and delivery in Chhatrapati Sambhajinagar (Aurangabad).",
};

const FAQ_GROUPS: FaqItem["group"][] = [
  "ordering",
  "measurement",
  "fabrics",
  "protect",
  "delivery",
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Questions
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
            Frequently asked questions.
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65] md:text-lg">
            Clear answers on ordering, measurement, fabric care, Omara Protect,
            and fitting. Items marked TODO await written confirmation from
            Omara.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 space-y-16">
        {FAQ_GROUPS.map((group) => {
          const groupItems = faqs
            .filter((item) => item.group === group)
            .map((item) => ({
              id: item.id,
              title: item.question,
              body: item.answer,
              meta: item.pendingQuestionId
                ? `Pending confirmation: ${item.pendingQuestionId}`
                : undefined,
            }));

          return (
            <section
              key={group}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                  Topic
                </p>
                <h2 className="font-display text-charcoal mt-2 text-[32px] leading-tight font-medium">
                  {faqGroupLabels[group]}
                </h2>
              </div>

              <div className="lg:col-span-8">
                <Accordion items={groupItems} />
              </div>
            </section>
          );
        })}
      </div>

      <div className="border-gold-500/40 bg-linen/35 mt-20 flex flex-col items-start justify-between gap-6 rounded-[2px] border p-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-charcoal text-3xl font-medium">
            Still deciding?
          </h2>
          <p className="text-stone mt-1 text-sm">
            Book a home visit or stop by our Jalna Road showroom to see fabrics
            in natural light.
          </p>
        </div>
        <Link
          href="/book"
          className="text-ivory inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-teal-900 px-7 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
        >
          Book a home visit
          <ArrowRight size={15} weight="light" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
