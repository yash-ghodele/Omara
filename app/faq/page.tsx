import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Accordion } from "@/components/Accordion";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { faqGroupLabels, faqs } from "@/content/faqs";
import type { FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers on ordering, home measurement, custom stitching, fabrics, OMARA Protect, and delivery in Chhatrapati Sambhajinagar (Aurangabad).",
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
        <div className="border-line border-b pb-10">
          <SectionTitle
            as="h1"
            eyebrow="Questions"
            title="Frequently asked questions."
          />
          <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
            Clear answers on ordering, measurement, fabric care, OMARA Protect,
            and fitting. Items marked TODO await written confirmation from
            OMARA.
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
                <SectionTitle eyebrow="Topic" title={faqGroupLabels[group]} />
              </div>

              <div className="lg:col-span-8">
                <Accordion items={groupItems} />
              </div>
            </section>
          );
        })}
      </div>

      <div className="border-maroon bg-offwhite mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border-[1.5px] p-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-teal text-3xl font-medium italic">
            Still deciding?
          </h2>
          <p className="text-ink mt-1 text-sm">
            Book a home visit or stop by our Jalna Road showroom to see fabrics
            in natural light.
          </p>
        </div>
        <Link
          href="/book"
          className="bg-teal inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
        >
          Book a home visit
          <ArrowRight size={15} weight="light" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
