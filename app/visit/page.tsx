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
import { siteConfig } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visit Showroom",
  description:
    "Visit the Omara Home Furnishings showroom on Jalna Road, CIDCO, Chhatrapati Sambhajinagar (Aurangabad) to feel styled room sets.",
};

export default function VisitPage() {
  const whatsappUrl = waLink("Visit Showroom");

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <div className="border-gold-500/40 border-b pb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
            Showroom
          </p>
          <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
            {siteConfig.visitBandHeadline}
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65] md:text-lg">
            {siteConfig.visitBandCopy}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {siteConfig.mapsUrl ? (
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
              >
                Get directions
                <ArrowUpRight size={15} weight="light" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/book"
                className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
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
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
              >
                <WhatsappLogo size={17} weight="light" aria-hidden="true" />
                WhatsApp us
              </a>
            ) : (
              <Link
                href="/collections"
                className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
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
            tone="linen"
            label="Google Maps embed (TODO OQ-05)"
            caption="Confirmed Jalna Road, CIDCO map coordinates and directions link will appear here once OQ-05 is answered."
          />
        </div>

        <div className="border-gold-500/40 bg-linen/30 space-y-6 rounded-[2px] border p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Location &amp; Hours
            </p>
            <h2 className="font-display text-charcoal mt-2 text-3xl font-medium">
              {siteConfig.area}
            </h2>
            <p className="text-stone text-sm">
              {siteConfig.cityPrimary} ({siteConfig.cityLegacy})
            </p>
          </div>

          <dl className="border-gold-500/35 space-y-4 border-t pt-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                weight="light"
                className="mt-0.5 shrink-0 text-teal-900"
              />
              <div>
                <dt className="text-charcoal font-semibold">
                  Street address &amp; landmark
                </dt>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.streetAddress}
                </dd>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.landmark}
                </dd>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.parkingNote}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                size={18}
                weight="light"
                className="mt-0.5 shrink-0 text-teal-900"
              />
              <div>
                <dt className="text-charcoal font-semibold">Showroom hours</dt>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.hours}
                </dd>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.weeklyOff}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                size={18}
                weight="light"
                className="mt-0.5 shrink-0 text-teal-900"
              />
              <div>
                <dt className="text-charcoal font-semibold">
                  Phone &amp; email
                </dt>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.phoneHref ? (
                    <a
                      href={siteConfig.phoneHref}
                      className="font-medium text-teal-900 underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  ) : (
                    siteConfig.phoneDisplay
                  )}
                </dd>
                <dd className="text-stone mt-1 text-xs leading-relaxed">
                  {siteConfig.email}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
