import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "For Trade",
  description:
    "Dedicated fabric sampling, custom tailoring, and installation support for interior designers and architects in Chhatrapati Sambhajinagar.",
};

export default function TradePage() {
  return (
    <PageShell
      eyebrow="Trade & Architects"
      title="For designers and architects."
      description="Dedicated sampling, room-by-room specification support, and dependable local fitting for residential and studio projects. Trade terms and enquiry form arrive in Phase 2/4."
      phaseNote="Phase 1 placeholder · Trade programme terms await OQ-14 confirmation."
      primaryCta={{ label: "Book a showroom session", href: "/book" }}
      secondaryCta={{ label: "Visit showroom", href: "/visit" }}
    />
  );
}
