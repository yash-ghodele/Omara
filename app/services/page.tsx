import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "In-home measurement, custom stitching, fitting, interior styling, whole-home furnishing, and Omara Protect in Chhatrapati Sambhajinagar.",
};

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="Measured, stitched, and fitted at home."
      description="From a single window to a whole-home handover, our team manages measurement, tailoring, hardware installation, and fabric care."
      phaseNote="Phase 1 placeholder · Service lead times and coverage details await OQ-11 confirmation."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="border-gold-500/40 bg-linen/35 rounded-[2px] border p-6"
          >
            <h2 className="font-display text-charcoal text-2xl font-medium">
              {service.title}
            </h2>
            <p className="text-stone mt-2 text-sm">{service.promise}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
