import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { faqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Common questions about home measurement, custom stitching, fabrics, and Omara Protect at Omara Home Furnishings.",
};

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="Questions"
      title="Frequently asked questions."
      description="Clear answers on home measurement, custom stitching, fabrics, and Omara Protect."
      phaseNote="Phase 1 placeholder · Items marked TODO await confirmed scope and product sheets (OQ-03, OQ-04, OQ-11)."
    >
      <div className="divide-gold-500/40 border-gold-500/40 divide-y border-y">
        {faqs.map((item) => (
          <div key={item.id} className="py-5">
            <h2 className="text-charcoal font-sans text-base font-semibold">
              {item.question}
            </h2>
            <p className="text-stone mt-2 text-sm leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
