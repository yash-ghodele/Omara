import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "curtains",
    name: "Curtains",
    intro:
      "From airy sheers that soften morning light to blackouts for deep sleep, stitched to your window and fitted by our team.",
    rooms: ["living", "bedroom", "dining", "kids"],
    buyingGuideTitle: "Curtain guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "TODO(OQ-11): Measurement scope and fullness guidelines pending showroom confirmation.",
      "Sheer vs blackout layering notes will expand here in Phase 2.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot curtain photography",
  },
  {
    slug: "blinds",
    name: "Blinds",
    intro:
      "Clean lines and easy control, for studies, kitchens and modern living rooms.",
    rooms: ["living", "dining", "bedroom"],
    buyingGuideTitle: "Blinds guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "TODO(OQ-11): Roller, Roman, and zebra blind hardware & installation notes pending confirmation.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot blinds photography",
  },
  {
    slug: "rugs-carpets",
    name: "Rugs & carpets",
    intro: "The piece that pulls a room together, underfoot.",
    rooms: ["living", "bedroom", "dining"],
    buyingGuideTitle: "Rug sizing guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "Living and dining rug proportion notes will expand here in Phase 2.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot rug photography",
  },
  {
    slug: "bedsheets-quilts",
    name: "Bedsheets & quilts",
    intro: "Bedding you'll want to come home to.",
    rooms: ["bedroom", "kids"],
    buyingGuideTitle: "Bedding care guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "Thread-count, weave, and seasonal quilt guidance will expand here in Phase 2.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot bedding photography",
  },
  {
    slug: "sofa-covers",
    name: "Sofa covers",
    intro: "A new sofa feeling, without a new sofa.",
    rooms: ["living"],
    buyingGuideTitle: "Sofa cover guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "Ready-fit vs tailored upholstery notes and Omara Protect pairing will expand here in Phase 2.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot sofa cover photography",
  },
  {
    slug: "decor",
    name: "Decor",
    intro: "The finishing details: cushions, throws and accents.",
    rooms: ["living", "bedroom", "dining", "kids"],
    buyingGuideTitle: "Styling accents guide (Phase 2 editorial)",
    buyingGuidePoints: [
      "Pairing cushions, throws, and texture contrasts across room sets.",
    ],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot decor photography",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
