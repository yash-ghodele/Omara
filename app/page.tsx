import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Clock,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { DrapeReveal } from "@/components/DrapeReveal";
import { HomeStudioTeaser } from "@/components/HomeStudioTeaser";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { Reveal } from "@/components/Reveal";
import { categories } from "@/content/categories";
import { siteConfig } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

const INSTAGRAM_PLACEHOLDER_SLOTS = [
  "Reel slot 01 · Living room drape styling (TODO OQ-07)",
  "Reel slot 02 · Sheer morning light (TODO OQ-07)",
  "Reel slot 03 · Omara Protect water beading (TODO OQ-07)",
  "Post slot 04 · Bedroom blackout pairing (TODO OQ-07)",
  "Post slot 05 · Handwoven rug texture (TODO OQ-07)",
  "Post slot 06 · Jalna Road showroom visit (TODO OQ-07)",
];

export default function HomePage() {
  const rebrandBody = siteConfig.showFormerBrand
    ? siteConfig.rebrandCopyWithHistory
    : siteConfig.rebrandCopy;
  const whatsappVisitUrl = waLink("Showroom visit");

  return (
    <>
      {/* 1. Hero */}
      <section className="text-ivory relative flex min-h-[88svh] items-end bg-teal-900 pt-28 pb-16 md:pb-24">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-end gap-10 px-5 md:px-10 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-7">
            <DrapeReveal immediate>
              <div
                aria-hidden="true"
                className="bg-gold-500/40 mb-8 h-px w-full md:mb-10"
              />
            </DrapeReveal>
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

          <div className="lg:col-span-5">
            <DrapeReveal immediate>
              <PlaceholderFrame
                aspect="3/2"
                darkSurface
                label="Showroom reel frame (TODO OQ-17)"
                caption="Muted 6–10 s showroom room-set video loop will play here once the shoot assets are added to public/."
              />
            </DrapeReveal>
          </div>
        </div>
      </section>

      {/* 2. Shop by room */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <Reveal>
          <div className="border-gold-500/40 flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                Shop by room
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[56px]">
                Every space, dressed for how you live.
              </h2>
            </div>
            <Link
              href="/collections"
              className="omara-link-underline inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-teal-900"
            >
              Browse all fabrics
              <ArrowRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.roomShowcases.map((room, index) => (
            <Reveal key={room.id} delay={index * 0.08}>
              <Link
                href={`/collections?room=${room.id}`}
                className="group border-gold-500/40 bg-linen/30 hover:bg-linen/60 flex h-full flex-col justify-between rounded-[2px] border p-4 transition-colors"
              >
                <div>
                  <div className="overflow-hidden rounded-[2px]">
                    <div className="transition-transform duration-400 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                      <PlaceholderFrame
                        aspect="4/5"
                        tone="linen"
                        label="Room set (TODO OQ-17)"
                        caption={room.placeholderNote}
                      />
                    </div>
                  </div>
                  <h3 className="font-display text-charcoal mt-5 text-3xl font-medium group-hover:text-teal-900">
                    {room.name}
                  </h3>
                  <p className="text-stone mt-2 text-sm leading-relaxed">
                    {room.subtitle}
                  </p>
                </div>

                <div className="border-gold-500/30 mt-5 border-t pt-3">
                  <p className="text-xs font-medium text-teal-900 capitalize">
                    {room.categories
                      .map((slug) => slug.replace("-", " & "))
                      .join(" · ")}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Room Studio teaser */}
      <section className="border-gold-500/40 bg-linen/25 border-y">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
          <Reveal>
            <HomeStudioTeaser />
          </Reveal>
        </div>
      </section>

      {/* 4. Our range (3x2 grid on desktop, horizontal scroll on mobile) */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <Reveal>
          <div className="border-gold-500/40 flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                Our range
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[56px]">
                Six categories under one roof.
              </h2>
            </div>
            <Link
              href="/collections"
              className="omara-link-underline inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-teal-900"
            >
              Open collection explorer
              <ArrowRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/collections/${category.slug}`}
              className="group border-gold-500/40 bg-ivory hover:bg-linen/40 min-w-[78vw] shrink-0 snap-start rounded-[2px] border p-5 transition-colors sm:min-w-[46vw] md:min-w-0"
            >
              <PlaceholderFrame
                aspect="3/2"
                tone="linen"
                label="Category photo (TODO OQ-13)"
                caption={category.placeholderImageNote}
              />
              <h3 className="font-display text-charcoal mt-5 text-3xl font-medium group-hover:text-teal-900">
                {category.name}
              </h3>
              <p className="text-stone mt-2 text-sm leading-relaxed">
                {category.intro}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-teal-900 uppercase">
                Explore {category.name}
                <ArrowRight size={14} weight="light" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Omara Protect band (teal-900) */}
      <section className="text-ivory bg-teal-900">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 py-24 md:px-10 lg:grid-cols-12 lg:px-16 lg:py-36">
          <div className="lg:col-span-6">
            <DrapeReveal>
              <PlaceholderFrame
                aspect="3/2"
                darkSurface
                label="Protect stain-beading clip (TODO OQ-17)"
                caption="Macro clip of chai, coffee, and water beading on treated curtain and sofa weave."
              />
            </DrapeReveal>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <p className="text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
                Omara Protect
              </p>
              <h2 className="font-display text-ivory mt-3 text-[32px] leading-tight font-medium md:text-[52px]">
                {siteConfig.protectHeadline}
              </h2>
              <p className="font-display text-gold-300 mt-4 text-2xl italic md:text-3xl">
                {siteConfig.protectHinglish}
              </p>
              <p className="text-ivory/85 mt-4 max-w-xl text-base leading-[1.65]">
                {siteConfig.protectSubline}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/protect"
                  className="bg-ivory hover:bg-linen inline-flex min-h-11 items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-teal-900 transition-colors"
                >
                  Discover Protect
                  <ArrowRight size={16} weight="light" aria-hidden="true" />
                </Link>
                <Link
                  href="/book?service=protect"
                  className="border-gold-300/60 text-ivory inline-flex min-h-11 items-center rounded-full border px-7 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
                >
                  Book coating visit
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Rebrand story (OQ-06 "not shown" variant until confirmed) */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                Our Story
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[56px]">
                {siteConfig.rebrandHeadline}
              </h2>
              <p className="text-stone mt-5 text-base leading-[1.65] md:text-lg">
                {rebrandBody}
              </p>
              <div className="mt-8">
                <Link
                  href="/story"
                  className="omara-link-underline inline-flex min-h-11 items-center gap-2 text-sm font-medium text-teal-900"
                >
                  Read our story
                  <ArrowRight size={16} weight="light" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <DrapeReveal>
              <PlaceholderFrame
                aspect="3/2"
                tone="linen"
                label="Showroom craft & hands at work (TODO OQ-17)"
                caption="Warm-neutral showroom portrait and tailoring detail pending TCU showroom shoot."
              />
            </DrapeReveal>
          </div>
        </div>
      </section>

      {/* 7. Real homes & Google reviews (honest placeholders until OQ-10 & OQ-07) */}
      <section className="border-gold-500/40 bg-linen/25 border-y">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
          <Reveal>
            <div className="border-gold-500/40 flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                  Real Homes &amp; Reviews
                </p>
                <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[52px]">
                  Homes styled across the city.
                </h2>
              </div>
              <Link
                href="/homes"
                className="omara-link-underline inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-teal-900"
              >
                See project slots
                <ArrowRight size={16} weight="light" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PlaceholderFrame
                aspect="3/2"
                tone="ivory"
                label="Real-home before/after carousel (TODO OQ-10)"
                caption="At least 3 consented customer homes in Chhatrapati Sambhajinagar will appear here once photographed in Phase 3."
              />
            </div>

            <div className="border-gold-500/40 bg-ivory flex flex-col justify-between rounded-[2px] border p-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                  Google reviews
                </p>
                <h3 className="font-display text-charcoal mt-3 text-2xl font-medium">
                  Verified customer reviews coming soon
                </h3>
                <p className="text-stone mt-3 text-sm leading-relaxed">
                  We publish only verified Google Business Profile ratings and
                  consented customer words (TODO OQ-07 &amp; OQ-10). No invented
                  quotes appear here.
                </p>
              </div>
              <div className="border-gold-500/30 mt-6 border-t pt-4">
                <Link
                  href="/homes"
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-teal-900 uppercase"
                >
                  View Real Homes layout
                  <ArrowRight size={14} weight="light" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Instagram strip (6 slots) */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
        <Reveal>
          <div className="border-gold-500/40 flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                From Instagram
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[52px]">
                Inside the showroom &amp; reels.
              </h2>
            </div>
            <p className="text-stone text-xs font-medium">
              {siteConfig.instagramHandle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_PLACEHOLDER_SLOTS.map((slot) => (
            <PlaceholderFrame
              key={slot}
              aspect="9/16"
              tone="linen"
              label="IG Post"
              caption={slot}
            />
          ))}
        </div>
      </section>

      {/* 9. Visit us band */}
      <section className="border-gold-500/40 bg-linen/35 border-t">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 py-24 md:px-10 lg:grid-cols-12 lg:px-16 lg:py-32">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Visit showroom
            </p>
            <h2 className="font-display text-charcoal text-[32px] leading-tight font-medium tracking-[-0.005em] md:text-[56px]">
              {siteConfig.visitBandHeadline}
            </h2>
            <p className="text-stone max-w-xl text-base leading-[1.65]">
              {siteConfig.visitBandCopy}
            </p>

            <div className="border-gold-500/40 text-charcoal space-y-3 border-t pt-5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="light"
                  className="mt-0.5 shrink-0 text-teal-900"
                />
                <div>
                  <p className="font-medium">
                    {siteConfig.area}, {siteConfig.cityPrimary} (
                    {siteConfig.cityLegacy})
                  </p>
                  <p className="text-stone text-xs">
                    {siteConfig.streetAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  size={18}
                  weight="light"
                  className="mt-0.5 shrink-0 text-teal-900"
                />
                <p className="text-stone text-xs">{siteConfig.hours}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/visit"
                className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
              >
                Get directions &amp; hours
                <ArrowRight size={15} weight="light" aria-hidden="true" />
              </Link>
              {whatsappVisitUrl ? (
                <a
                  href={whatsappVisitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
                >
                  <WhatsappLogo size={17} weight="light" aria-hidden="true" />
                  WhatsApp us
                </a>
              ) : (
                <Link
                  href="/book"
                  className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
                >
                  Book a home visit
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <PlaceholderFrame
              aspect="3/2"
              tone="ivory"
              label="Showroom map pin (TODO OQ-05)"
              caption="Interactive map embed and verified Jalna Road, CIDCO pin will load once OQ-05 coordinates are confirmed."
            />
          </div>
        </div>
      </section>
    </>
  );
}
