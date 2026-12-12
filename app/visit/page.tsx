import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visit Showroom",
  description:
    "Visit the OMARA Home Furnishings showroom on Jalna Road, CIDCO, Chhatrapati Sambhajinagar (Aurangabad) to feel styled room sets.",
};

export default function VisitPage() {
  const whatsappUrl = waLink("Visit Showroom");

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-line border-b pb-10">
          <SectionTitle
            as="h1"
            eyebrow="Showroom"
            title={siteConfig.visitBandHeadline}
          />
          <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
            {siteConfig.visitBandCopy}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {siteConfig.mapsUrl ? (
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
              >
                Get directions
                <ArrowUpRight size={15} weight="light" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/book"
                className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
              >
                Book a showroom or home visit
                <ArrowRight size={15} weight="light" aria-hidden="true" />
              </Link>
            )}

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-teal text-teal inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
              >
                <WhatsappLogo size={17} weight="light" aria-hidden="true" />
                WhatsApp us
              </a>
            ) : (
              <Link
                href="/collections"
                className="border-teal text-teal inline-flex min-h-12 items-center rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
              >
                Explore collections
              </Link>
            )}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PlaceholderFrame
            aspect="3/2"
            tone="sand"
            label="Google Maps embed (TODO OQ-05)"
            caption="Confirmed Jalna Road, CIDCO map coordinates and directions link will appear here once OQ-05 is answered."
          />
        </div>

        <div className="border-maroon bg-offwhite space-y-6 rounded-2xl border-[1.5px] p-6 lg:col-span-5">
          <div>
            <p className="text-teal text-xs font-extrabold tracking-[0.12em] uppercase">
              Location &amp; Hours
            </p>
            <h2 className="font-display text-teal mt-2 text-3xl font-medium italic">
              {siteConfig.area}
            </h2>
            <p className="text-stone text-sm font-medium">
              {siteConfig.cityPrimary} ({siteConfig.cityLegacy})
            </p>
          </div>

          <dl className="border-line space-y-4 border-t pt-4 text-sm">
            <div>
              <dt className="text-ink flex items-center gap-2.5 font-extrabold">
                <MapPin
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-teal shrink-0"
                />
                <span>Street address &amp; landmark</span>
              </dt>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.streetAddress}
              </dd>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.landmark}
              </dd>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.parkingNote}
              </dd>
            </div>

            <div>
              <dt className="text-ink flex items-center gap-2.5 font-extrabold">
                <Clock
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-teal shrink-0"
                />
                <span>Showroom hours</span>
              </dt>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.hours}
              </dd>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.weeklyOff}
              </dd>
            </div>

            <div>
              <dt className="text-ink flex items-center gap-2.5 font-extrabold">
                <Phone
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-teal shrink-0"
                />
                <span>Phone &amp; email</span>
              </dt>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.phoneHref ? (
                  <a
                    href={siteConfig.phoneHref}
                    className="text-teal font-extrabold underline"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  siteConfig.phoneDisplay
                )}
              </dd>
              <dd className="text-stone mt-1 pl-7 text-xs leading-relaxed">
                {siteConfig.email}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
