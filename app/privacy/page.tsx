import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Omara Home Furnishings handles visitor enquiries, consent preferences, and data deletion requests.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy policy."
      description="We collect only the contact and room details you share to arrange home visits or respond on WhatsApp, plus optional analytics when you consent."
      phaseNote={`Phase 1 placeholder · Legal entity (${siteConfig.legalEntityName}) and DPDP Act 2023 deletion contact await OQ-16 & OQ-05.`}
    />
  );
}
