import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getProjectBySlug, projects } from "@/content/projects";

interface HomeProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: HomeProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function HomeProjectPage({
  params,
}: HomeProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <PageShell
      eyebrow={`Real Homes · ${project.area}`}
      title={project.title}
      description={project.summary}
      phaseNote="Phase 1 placeholder · Before/after slider and consented project details arrive in Phase 3 (TODO OQ-10)."
      secondaryCta={{ label: "All projects", href: "/homes" }}
    />
  );
}
