import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "/",
    "/collections",
    "/studio",
    "/protect",
    "/homes",
    "/story",
    "/services",
    "/trade",
    "/visit",
    "/book",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const categoryRoutes = categories.map(
    (category) => `/collections/${category.slug}`
  );
  const projectRoutes = projects.map((project) => `/homes/${project.slug}`);

  return [...staticRoutes, ...categoryRoutes, ...projectRoutes].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
    })
  );
}
