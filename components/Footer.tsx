import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  InstagramLogo,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer data-surface="dark" className="bg-teal text-white">
      <div aria-hidden="true" className="bg-gold-gradient h-[3px] w-full" />
      <div
        aria-hidden="true"
        className="bg-yellow/60 mt-[3px] h-[1px] w-full"
      />

      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 lg:px-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <BrandMark variant="primary" tone="light" />
            <p className="font-display max-w-sm text-2xl leading-snug font-medium text-white italic">
              {siteConfig.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-teal-50">
              {siteConfig.subline}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-yellow text-xs font-extrabold tracking-[0.12em] uppercase">
              Showroom
            </p>
            <div className="space-y-3 text-sm text-white">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-yellow mt-0.5 shrink-0"
                />
                <div>
                  <p className="font-medium">
                    {siteConfig.area}, {siteConfig.cityPrimary} (
                    {siteConfig.cityLegacy})
                  </p>
                  <p className="mt-0.5 text-xs text-teal-50">
                    {siteConfig.streetAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-yellow mt-0.5 shrink-0"
                />
                <p className="text-xs text-teal-50">{siteConfig.hours}</p>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-yellow mt-0.5 shrink-0"
                />
                {siteConfig.phoneHref ? (
                  <a
                    href={siteConfig.phoneHref}
                    className="decoration-yellow/70 hover:text-yellow underline underline-offset-4"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-xs text-teal-50">
                    {siteConfig.phoneDisplay}
                  </span>
                )}
              </div>

              <div className="flex items-start gap-2.5">
                <InstagramLogo
                  size={18}
                  weight="light"
                  aria-hidden="true"
                  className="text-yellow mt-0.5 shrink-0"
                />
                {siteConfig.instagramUrl ? (
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow inline-flex items-center gap-1"
                  >
                    {siteConfig.instagramHandle}
                    <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-teal-50">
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
                  className="border-yellow text-yellow inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-5 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-700"
                >
                  Open in Google Maps
                  <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/visit"
                  className="border-yellow text-yellow inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-5 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-700"
                >
                  Showroom &amp; directions
                  <ArrowUpRight size={14} weight="light" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-yellow text-xs font-extrabold tracking-[0.12em] uppercase">
              Explore
            </p>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                {siteConfig.footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-yellow inline-flex min-h-11 items-center text-teal-50 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/20 pt-8 text-xs text-teal-50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}.{" "}
            {siteConfig.cityPrimary} ({siteConfig.cityLegacy}).
          </p>
          <p className="text-yellow">{siteConfig.agencyCredit.label}</p>
        </div>
      </div>
    </footer>
  );
}
