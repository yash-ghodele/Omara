import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Omara Home Furnishings handles visitor enquiries, consent preferences, and DPDP Act 2023 deletion requests.",
};

const POLICY_SECTIONS = [
  {
    title: "1. What information we collect",
    body: "When you book a home visit, request Omara Protect, or submit a trade enquiry, we collect only the details you enter—such as your name, mobile number, city area or address, room needs, and optional WhatsApp preference.",
  },
  {
    title: "2. How your details are used",
    body: "Your enquiry details are used strictly to schedule showroom or home measurement visits, prepare furnishing quotations, and respond via phone or WhatsApp when you opt in. Lead entries are recorded in Omara's internal enquiry log.",
  },
  {
    title: "3. Optional analytics and cookies",
    body: "Analytics scripts (such as Google Analytics, Meta Pixel, and Microsoft Clarity) are enabled only after you grant consent in our cookie notice. Shortlist selections are stored locally in your browser's storage and are not sent unless you share them on WhatsApp or attach them to a booking.",
  },
  {
    title: "4. Your rights under the DPDP Act 2023",
    body: `You may request access, correction, or deletion of your enquiry details at any time. Confirmed contact email and legal entity details (${siteConfig.legalEntityName}) are pending final sign-off (${siteConfig.email}, TODO OQ-05 / OQ-16).`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Legal
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px]">
            Privacy policy.
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65]">
            Prepared for Omara Home Furnishings, {siteConfig.area},{" "}
            {siteConfig.cityPrimary} ({siteConfig.cityLegacy}). Final legal
            sign-off pending (TODO OQ-16).
          </p>
        </div>
      </Reveal>

      <div className="mt-12 max-w-3xl space-y-10">
        {POLICY_SECTIONS.map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="font-display text-charcoal text-2xl font-medium md:text-3xl">
              {sec.title}
            </h2>
            <p className="text-stone text-sm leading-[1.7] md:text-base">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
