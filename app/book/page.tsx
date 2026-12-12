import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Book a Home Visit",
  description:
    "Schedule an in-home measurement, styling consultation, or Omara Protect appointment in Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function BookPage() {
  return (
    <PageShell
      eyebrow="Home Visit"
      title="Book a home visit."
      description="The 5-step booking wizard (categories, rooms, city area, preferred slot, +91 mobile verification, and automatic shortlist/Room Studio look attachment) launches in Phase 4."
      phaseNote="Phase 1 placeholder · Lead routing owner and call-back SLA await OQ-08."
      primaryCta={{ label: "Explore collections", href: "/collections" }}
      secondaryCta={{ label: "Try Room Studio", href: "/studio" }}
    />
  );
}
