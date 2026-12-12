import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { DrapeReveal } from "@/components/DrapeReveal";
import { HomeStudioTeaser } from "@/components/HomeStudioTeaser";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { StripeDivider } from "@/components/StripeDivider";
import { ValueCard } from "@/components/ValueCard";
import { categories } from "@/content/categories";
import { siteConfig } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

const INSTAGRAM_PLACEHOLDER_SLOTS = [
  "Reel slot 01 · Living room drape styling (TODO OQ-07)",
  "Reel slot 02 · Sheer morning light (TODO OQ-07)",
  "Reel slot 03 · OMARA Protect water beading (TODO OQ-07)",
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
      {/* 1. Duotone Hero */}
      <section
        data-surface="dark"
        className="duotone relative flex min-h-[88svh] items-end pt-32 pb-16 text-white md:pb-24"
      >
        <Image
          src="/studio/scenes/living.webp"
          alt="OMARA styled living room backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="duotone-overlay" />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="text-yellow text-xs font-extrabold tracking-[0.12em] uppercase md:text-[13px]">
              {siteConfig.eyebrowPositioning} &middot; {siteConfig.area}
            </p>
            <h1 className="font-display mt-5 text-[44px] leading-[1.05] font-medium text-white italic md:text-[72px] lg:text-[84px]">
              Designed for homes with{" "}
              <span className="text-yellow">taste.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-[1.6] text-teal-50 md:text-[22px]">
              {siteConfig.subline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="bg-gold-gradient text-ink inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-opacity hover:opacity-95"
              >
                Book a home visit
                <ArrowRight size={16} weight="light" aria-hidden="true" />
              </Link>
              <Link
                href="/collections"
                className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-white px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700/70"
              >
                Explore collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by room */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-4 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Shop by room"
              title="Every space, dressed for how you live."
            />
            <Link
              href="/collections"
              className="omara-link-underline text-teal inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-extrabold whitespace-nowrap"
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
                className="group border-line bg-offwhite hover:bg-sand/60 flex h-full flex-col justify-between rounded-2xl border p-4 transition-colors"
              >
                <div>
                  <div className="overflow-hidden rounded-xl">
                    <div className="transition-transform duration-400 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                      <PlaceholderFrame
                        aspect="4/5"
                        tone="sand"
                        label="Room set (TODO OQ-17)"
                        caption={room.placeholderNote}
                      />
                    </div>
                  </div>
                  <h3 className="font-display text-teal mt-5 text-2xl font-medium italic md:text-[30px]">
                    {room.name}
                  </h3>
                  <p className="text-ink mt-2 text-sm leading-relaxed">
                    {room.subtitle}
                  </p>
                </div>

                <div className="border-line mt-5 border-t pt-3">
                  <p className="text-stone text-xs font-medium capitalize">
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
      <section className="bg-offwhite">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
          <Reveal>
            <HomeStudioTeaser />
          </Reveal>
        </div>
      </section>

      {/* 4. Our range (3x2 desktop / horizontal scroll mobile, sand cards + amber semicircle) */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-4 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Our range"
              title="Six categories under one roof."
            />
            <Link
              href="/collections"
              className="omara-link-underline text-teal inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-extrabold whitespace-nowrap"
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
              className="group border-line bg-sand hover:bg-offwhite relative min-w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border p-5 transition-colors sm:min-w-[46vw] md:min-w-0"
            >
              <div
                aria-hidden="true"
                className="semicircle-amber -top-16 -right-16 h-40 w-40 opacity-85"
              />
              <div className="relative">
                <PlaceholderFrame
                  aspect="3/2"
                  tone="white"
                  label="Category photo (TODO OQ-13)"
                  caption={category.placeholderImageNote}
                />
                <h3 className="font-display text-teal mt-5 text-2xl font-medium italic md:text-[32px]">
                  {category.name}
                </h3>
                <p className="text-ink mt-2 text-sm leading-relaxed">
                  {category.intro}
                </p>
                <span className="text-teal mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.06em] uppercase">
                  Explore {category.name}
                  <ArrowRight size={14} weight="light" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. OMARA Protect feature panel (40 px top corners + overlapping bottom media) */}
      <section className="mx-auto max-w-[1320px] px-5 pt-4 pb-28 md:px-10 lg:px-16 lg:pb-44">
        <div
          data-surface="dark"
          className="panel-feature relative px-6 pt-14 pb-24 text-white md:px-14 md:pt-20 md:pb-28"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Reveal>
                <SectionTitle
                  eyebrow="OMARA Protect"
                  title={siteConfig.protectHeadline}
                  surface="dark"
                  titleTone="yellow"
                />
                <p className="font-display mt-5 text-2xl text-white italic md:text-3xl">
                  {siteConfig.protectHinglish}
                </p>
                <p className="mt-4 max-w-xl text-base leading-[1.65] text-teal-50">
                  {siteConfig.protectSubline}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/protect"
                    className="bg-gold-gradient text-ink inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-opacity hover:opacity-95"
                  >
                    Discover OMARA Protect
                    <ArrowRight size={16} weight="light" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/book?service=protect"
                    className="border-yellow text-yellow inline-flex min-h-12 items-center rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-700"
                  >
                    Book coating visit
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:-mb-36">
              <DrapeReveal>
                <div className="rounded-2xl bg-white p-2 shadow-[0_12px_32px_rgba(37,36,34,0.14)]">
                  <PlaceholderFrame
                    aspect="3/2"
                    darkSurface
                    label="Protect stain-beading clip (TODO OQ-17)"
                    caption="Macro clip of chai, coffee, and water beading on treated curtain and sofa weave."
                  />
                </div>
              </DrapeReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Brand story band with vertical/horizontal double stripe */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-5">
            <Reveal>
              <SectionTitle
                eyebrow="Our Story"
                title={siteConfig.rebrandHeadline}
              />
              <p className="text-ink mt-6 text-lg leading-[1.6] md:text-[20px]">
                {siteConfig.visionOfficial}
              </p>
              <p className="text-stone mt-4 text-base leading-[1.65]">
                {rebrandBody}
              </p>
              <div className="mt-8">
                <Link
                  href="/story"
                  className="omara-link-underline text-teal inline-flex min-h-11 items-center gap-2 text-sm font-extrabold"
                >
                  Read our story
                  <ArrowRight size={16} weight="light" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="flex justify-center lg:col-span-1">
            <StripeDivider />
          </div>

          <div className="lg:col-span-6">
            <DrapeReveal>
              <PlaceholderFrame
                aspect="3/2"
                tone="sand"
                label="Showroom craft & hands at work (TODO OQ-17)"
                caption="Warm-neutral showroom portrait and tailoring detail pending TCU showroom shoot."
              />
            </DrapeReveal>
          </div>
        </div>
      </section>

      {/* 7. Official Brand Values strip (5 maroon-bordered off-white cards) */}
      <section className="bg-offwhite/60">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-32">
          <Reveal>
            <SectionTitle eyebrow="Brand Values" title="What defines OMARA." />
          </Reveal>

          <div
            role="region"
            aria-label="Brand values"
            tabIndex={0}
            className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pb-0"
          >
            {siteConfig.valuesOfficial.map((val) => (
              <ValueCard
                key={val.title}
                title={val.title}
                line={val.line}
                className="min-w-[74vw] shrink-0 snap-start sm:min-w-[44vw] lg:min-w-0"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Real homes & Google reviews */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-4 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Real Homes & Reviews"
              title="Homes styled across the city."
            />
            <Link
              href="/homes"
              className="omara-link-underline text-teal inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-extrabold whitespace-nowrap"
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
              tone="sand"
              label="Real-home before/after carousel (TODO OQ-10)"
              caption="At least 3 consented customer homes in Chhatrapati Sambhajinagar will appear here once photographed in Phase 3."
            />
          </div>

          <div className="border-line bg-offwhite flex flex-col justify-between rounded-2xl border p-6 lg:col-span-5">
            <div>
              <p className="text-teal text-xs font-extrabold tracking-[0.12em] uppercase">
                Google reviews
              </p>
              <h3 className="font-display text-teal mt-3 text-2xl font-medium italic md:text-3xl">
                Verified customer reviews coming soon
              </h3>
              <p className="text-ink mt-3 text-sm leading-relaxed">
                We publish only verified Google Business Profile ratings and
                consented customer words (TODO OQ-07 &amp; OQ-10). No invented
                quotes appear here.
              </p>
            </div>
            <div className="border-line mt-6 border-t pt-4">
              <Link
                href="/homes"
                className="text-teal inline-flex min-h-11 items-center gap-1.5 text-xs font-extrabold tracking-[0.06em] uppercase"
              >
                View Real Homes layout
                <ArrowRight size={14} weight="light" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Instagram strip */}
      <section className="bg-offwhite">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:px-16 lg:py-36">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 pb-4 md:flex-row md:items-end">
              <SectionTitle
                eyebrow="From Instagram"
                title="Inside the showroom & reels."
              />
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
                tone="sand"
                label="IG Post"
                caption={slot}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Visit us band */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 py-24 md:px-10 lg:grid-cols-12 lg:px-16 lg:py-32">
        <div className="space-y-5 lg:col-span-6">
          <SectionTitle
            eyebrow="Visit showroom"
            title={siteConfig.visitBandHeadline}
          />
          <p className="text-ink max-w-xl text-base leading-[1.65]">
            {siteConfig.visitBandCopy}
          </p>

          <div className="border-line text-ink space-y-3 border-t pt-5 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin
                size={18}
                weight="light"
                className="text-teal mt-0.5 shrink-0"
              />
              <div>
                <p className="font-extrabold">
                  {siteConfig.area}, {siteConfig.cityPrimary} (
                  {siteConfig.cityLegacy})
                </p>
                <p className="text-stone text-xs">{siteConfig.streetAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock
                size={18}
                weight="light"
                className="text-teal mt-0.5 shrink-0"
              />
              <p className="text-stone text-xs">{siteConfig.hours}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/visit"
              className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
            >
              Get directions &amp; hours
              <ArrowRight size={15} weight="light" aria-hidden="true" />
            </Link>
            {whatsappVisitUrl ? (
              <a
                href={whatsappVisitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-teal text-teal inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
              >
                <WhatsappLogo size={17} weight="light" aria-hidden="true" />
                WhatsApp us
              </a>
            ) : (
              <Link
                href="/book"
                className="border-teal text-teal inline-flex min-h-12 items-center rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
              >
                Book a home visit
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <PlaceholderFrame
            aspect="3/2"
            tone="offwhite"
            label="Showroom map pin (TODO OQ-05)"
            caption="Interactive map embed and verified Jalna Road, CIDCO pin will load once OQ-05 coordinates are confirmed."
          />
        </div>
      </section>

      {/* 11. Duotone closing CTA */}
      <section
        data-surface="dark"
        className="duotone relative py-28 text-white md:py-36"
      >
        <Image
          src="/studio/scenes/bedroom.webp"
          alt="OMARA bedroom backdrop"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="duotone-overlay" />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 text-center md:px-10 lg:px-16">
          <Reveal>
            <SectionTitle
              align="center"
              surface="dark"
              eyebrow={siteConfig.eyebrowPositioning}
              title={siteConfig.closingHeadline}
            />
            <p className="mx-auto mt-6 max-w-xl text-base leading-[1.65] text-teal-50 md:text-lg">
              Visit our showroom on Jalna Road or schedule an in-home
              consultation across {siteConfig.cityPrimary} (
              {siteConfig.cityLegacy}).
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book"
                className="bg-gold-gradient text-ink inline-flex min-h-12 items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold tracking-[0.04em] transition-opacity hover:opacity-95"
              >
                Book a home visit
                <ArrowRight size={16} weight="light" aria-hidden="true" />
              </Link>
              <Link
                href="/studio"
                className="border-yellow text-yellow inline-flex min-h-12 items-center rounded-full border-[1.5px] px-8 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-700/70"
              >
                Open Room Studio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
