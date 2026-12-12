import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Omara Home Furnishings brings curated fabrics, a styled showroom on Jalna Road, and in-home fitting to Chhatrapati Sambhajinagar.",
};

export default function StoryPage() {
  const storyBody = siteConfig.showFormerBrand
    ? siteConfig.rebrandCopyWithHistory
    : siteConfig.rebrandCopy;

  return (
    <PageShell
      eyebrow="Our Story"
      title={siteConfig.rebrandHeadline}
      description={storyBody}
      phaseNote="Phase 1 placeholder · Founding timeline, showroom gallery, and team portraits await OQ-06 and showroom shoot (OQ-17)."
      primaryCta={{ label: "Visit the showroom", href: "/visit" }}
      secondaryCta={{ label: "Explore services", href: "/services" }}
    />
  );
}
