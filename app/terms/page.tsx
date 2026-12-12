import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Website terms and service notes for Omara Home Furnishings, Chhatrapati Sambhajinagar (Aurangabad).",
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of service."
      description="Showroom visits, custom tailoring quotes, and Omara Protect service terms are confirmed in writing prior to work."
      phaseNote={`Phase 1 placeholder · Entity details (${siteConfig.legalEntityName}) await OQ-16; Protect warranty terms await OQ-03.`}
    />
  );
}
