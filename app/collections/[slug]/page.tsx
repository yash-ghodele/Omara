import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { categories, getCategoryBySlug } from "@/content/categories";
import { fabrics } from "@/content/fabrics";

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
    title: category.name,
    description: category.intro,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const matchingFabrics = fabrics.filter(
    (item) => item.category === category.slug
  );

  return (
    <PageShell
      eyebrow="Collection"
      title={category.name}
      description={category.intro}
      phaseNote={`${category.placeholderImageNote} · ${matchingFabrics.length} typed placeholder item(s) mapped.`}
      secondaryCta={{ label: "All collections", href: "/collections" }}
    >
      <div className="border-gold-500/40 bg-linen/30 rounded-[2px] border p-6">
        <h2 className="font-display text-charcoal text-2xl font-medium">
          {category.buyingGuideTitle}
        </h2>
        <ul className="text-stone mt-4 list-disc space-y-2 pl-5 text-sm">
          {category.buyingGuidePoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
