import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  Clock,
  Phone,
  InstagramLogo,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-gold-500/40 text-ivory border-t bg-teal-900">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 lg:px-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <BrandMark tone="light" size="footer" />
            <p className="font-display text-ivory max-w-sm text-2xl leading-snug font-medium">
              {siteConfig.tagline}
            </p>
            <p className="text-ivory/80 max-w-sm text-sm leading-relaxed">
              {siteConfig.subline}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
              Showroom
            </p>
            <div className="text-ivory/90 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-gold-300 mt-0.5 shrink-0"
                />
                <div>
                  <p className="font-medium">
                    {siteConfig.area}, {siteConfig.cityPrimary} (
                    {siteConfig.cityLegacy})
                  </p>
                  <p className="text-gold-300/90 mt-0.5 text-xs">
                    {siteConfig.streetAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-gold-300 mt-0.5 shrink-0"
                />
                <p className="text-ivory/80 text-xs">{siteConfig.hours}</p>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-gold-300 mt-0.5 shrink-0"
                />
                {siteConfig.phoneHref ? (
                  <a
                    href={siteConfig.phoneHref}
                    className="decoration-gold-300/60 hover:text-gold-300 underline underline-offset-4"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-gold-300/90 text-xs">
                    {siteConfig.phoneDisplay}
                  </span>
                )}
              </div>

              <div className="flex items-start gap-2.5">
                <InstagramLogo
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-gold-300 mt-0.5 shrink-0"
                />
                {siteConfig.instagramUrl ? (
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-300 inline-flex items-center gap-1"
                  >
                    {siteConfig.instagramHandle}
                    <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-gold-300/90 text-xs">
                    {siteConfig.instagramHandle}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-2">
              {siteConfig.mapsUrl ? (
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-gold-300/60 text-ivory inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-teal-700"
                >
                  Open in Google Maps
                  <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/visit"
                  className="border-gold-300/50 text-gold-300 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-teal-700"
                >
                  Showroom &amp; directions
                  <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
              Explore
            </p>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {siteConfig.footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ivory/85 hover:text-gold-300 inline-flex min-h-11 items-center transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-gold-500/40 text-ivory/75 mt-14 flex flex-col gap-4 border-t pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}.{" "}
            {siteConfig.cityPrimary} ({siteConfig.cityLegacy}).
          </p>
          <p className="text-gold-300">{siteConfig.agencyCredit.label}</p>
        </div>
      </div>
    </footer>
  );
}
