import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  House,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkle,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { Accordion } from "@/components/Accordion";
import { Reveal } from "@/components/Reveal";
import { services } from "@/content/services";
import type { ServiceItem } from "@/content/types";

export const metadata: Metadata = {
  title: "Services",
  description:
    "In-home measurement, custom stitching, fitting, interior styling, whole-home furnishing, and Omara Protect in Chhatrapati Sambhajinagar.",
};

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const props = {
    size: 24,
    weight: "light" as const,
    className: "text-teal-900",
    "aria-hidden": true as const,
  };
  switch (icon) {
    case "ruler":
      return <Ruler {...props} />;
    case "scissors":
      return <Scissors {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "sparkle":
      return <Sparkle {...props} />;
    case "house":
      return <House {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
  }
}

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Services
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
            Measured, stitched, and fitted at home.
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65] md:text-lg">
            From a single window blind to a whole-home handover, one local team
            handles guidance, tailoring, hardware fitting, and fabric care
            across Chhatrapati Sambhajinagar (Aurangabad).
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
            >
              Book a home visit
              <ArrowRight size={15} weight="light" aria-hidden="true" />
            </Link>
            <Link
              href="/protect"
              className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
            >
              Explore Omara Protect
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="mt-12 space-y-6">
        {services.map((service) => (
          <section
            key={service.id}
            className="border-gold-500/40 bg-linen/25 rounded-[2px] border p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex items-start gap-4 lg:col-span-5">
                <span className="border-gold-500/50 bg-ivory inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border">
                  <ServiceIcon icon={service.icon} />
                </span>
                <div>
                  <h2 className="font-display text-charcoal text-3xl font-medium">
                    {service.title}
                  </h2>
                  <p className="text-stone mt-2 text-sm leading-relaxed">
                    {service.promise}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Accordion
                  items={[
                    {
                      id: `service-how-${service.id}`,
                      title: "How it works",
                      body: service.steps.join(" "),
                      meta: service.pendingQuestionId
                        ? `Pending confirmation: ${service.pendingQuestionId}`
                        : undefined,
                    },
                  ]}
                />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
