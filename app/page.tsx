import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { DrapeReveal } from "@/components/DrapeReveal";
import { Reveal } from "@/components/Reveal";
import { categories } from "@/content/categories";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="text-ivory relative flex min-h-[88svh] items-end bg-teal-900 pt-28 pb-16 md:pb-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-10 lg:px-16">
          <DrapeReveal immediate>
            <div
              aria-hidden="true"
              className="bg-gold-500/40 mb-10 h-px w-full md:mb-14"
            />
          </DrapeReveal>
          <div>
            <p className="text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
              {siteConfig.area} &middot; {siteConfig.cityPrimary} (
              {siteConfig.cityLegacy})
            </p>
            <h1 className="font-display text-ivory mt-5 max-w-4xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
              {siteConfig.tagline}
            </h1>
            <p className="text-ivory/85 mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
              {siteConfig.subline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/collections"
                className="bg-ivory hover:bg-linen inline-flex min-h-11 items-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide text-teal-900 transition-colors"
              >
                Explore collections
                <ArrowRight size={16} weight="light" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className="border-gold-300/70 text-ivory inline-flex min-h-11 items-center rounded-full border px-7 py-3 text-sm font-medium tracking-wide transition-colors hover:bg-teal-700"
              >
                Book a home visit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <Reveal>
          <div className="border-gold-500/40 flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                Phase 1 Foundation Preview
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[56px]">
                Every room, made to measure.
              </h2>
            </div>
            <Link
              href="/studio"
              className="omara-link-underline inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-teal-900"
            >
              Preview Room Studio
              <ArrowRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.06}>
              <Link
                href={`/collections/${category.slug}`}
                className="group border-gold-500/40 bg-linen/40 hover:bg-linen/70 block rounded-[2px] border p-6 transition-colors"
              >
                <p className="text-stone text-xs font-semibold tracking-[0.14em] uppercase">
                  Collection
                </p>
                <h3 className="font-display text-charcoal mt-3 text-3xl font-medium transition-colors group-hover:text-teal-900">
                  {category.name}
                </h3>
                <p className="text-stone mt-3 text-sm leading-relaxed">
                  {category.intro}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-teal-900 uppercase">
                  View range
                  <ArrowRight size={14} weight="light" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
