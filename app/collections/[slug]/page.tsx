import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Accordion } from "@/components/Accordion";
import { CollectionsExplorer } from "@/components/CollectionsExplorer";
import { Reveal } from "@/components/Reveal";
import { categories, getCategoryBySlug } from "@/content/categories";
import { fabrics } from "@/content/fabrics";
import { faqs } from "@/content/faqs";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Collection not found" };
  return {
    title: `${category.name} in Chhatrapati Sambhajinagar (Aurangabad)`,
    description: category.intro,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryFabrics = fabrics.filter(
    (item) => item.category === category.slug
  );
  const categoryFaqs = faqs.filter((item) => category.faqIds.includes(item.id));

  const guideEntries = category.buyingGuideSections.map((sec, idx) => ({
    id: `${category.slug}-guide-${idx}`,
    title: sec.title,
    body: sec.body,
  }));

  const faqEntries = categoryFaqs.map((faq) => ({
    id: faq.id,
    title: faq.question,
    body: faq.answer,
  }));

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <Link
          href="/collections"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.12em] text-teal-900 uppercase hover:text-teal-700"
        >
          <ArrowLeft size={14} weight="light" aria-hidden="true" />
          All collections
        </Link>

        <div className="border-gold-500/40 mt-4 border-b pb-10">
          <p className="text-stone text-xs font-semibold tracking-[0.14em] uppercase">
            Collection · Chhatrapati Sambhajinagar (Aurangabad)
          </p>
          <h1 className="font-display text-charcoal mt-3 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
            {category.name}
          </h1>
          <p className="text-stone mt-5 max-w-2xl text-base leading-[1.65] md:text-lg">
            {category.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/book?category=${category.slug}`}
              className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
            >
              Book home measurement
              <ArrowRight size={15} weight="light" aria-hidden="true" />
            </Link>
            <Link
              href="/studio"
              className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-6 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
            >
              Try in Room Studio
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <h2 className="sr-only">Fabrics in {category.name}</h2>
        <CollectionsExplorer
          items={categoryFabrics}
          fixedCategory={category.slug}
        />
      </div>

      {/* Buying Guide */}
      <section className="border-gold-500/40 mt-24 border-t pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
              Buying guide
            </p>
            <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium md:text-[44px]">
              {category.buyingGuideTitle}
            </h2>
            <ul className="text-stone mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {category.buyingGuidePoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              items={guideEntries}
              defaultOpenIds={[guideEntries[0]?.id ?? ""]}
            />
          </div>
        </div>
      </section>

      {/* Category FAQs */}
      {faqEntries.length > 0 && (
        <section className="border-gold-500/40 mt-20 border-t pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
                Questions
              </p>
              <h2 className="font-display text-charcoal mt-3 text-[32px] leading-tight font-medium md:text-[44px]">
                {category.name} FAQs
              </h2>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={faqEntries} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
