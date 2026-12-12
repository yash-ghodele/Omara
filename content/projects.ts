import type { HomeProject } from "./types";

/**
 * Real-home projects await Omara showroom shoot and written customer consent (TODO(OQ-10)).
 * Never invent customer quotes, names, or project photos.
 */
export const projects: HomeProject[] = [
  {
    slug: "chhatrapati-sambhajinagar-placeholder",
    title: "TODO(OQ-10): Real-home project awaiting customer consent & shoot",
    area: "Chhatrapati Sambhajinagar (Aurangabad)",
    room: "living",
    summary:
      "Placeholder project slot for Phase 3 Real Homes lookbook. Real photography, product tags, and consented customer notes will replace this entry once OQ-10 is delivered.",
    productsUsed: ["curtains", "sofa-covers", "rugs-carpets"],
    isPlaceholder: true,
  },
];

export function getProjectBySlug(slug: string): HomeProject | undefined {
  return projects.find((project) => project.slug === slug);
}
