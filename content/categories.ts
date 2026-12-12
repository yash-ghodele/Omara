import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "curtains",
    name: "Curtains",
    intro:
      "From airy sheers that soften morning light to blackouts for deep sleep, stitched to your window and fitted by our team.",
    rooms: ["living", "bedroom", "dining", "kids"],
    buyingGuideTitle: "Curtains buying guide",
    buyingGuidePoints: [
      "Pair daytime sheers with evening blackout linings for bedrooms and sunlit living rooms.",
      "Choose pleat headings (eyelet, pinch pleat, or ripple fold) based on ceiling track or rod hardware.",
      "TODO(OQ-11): Confirm complimentary home measurement and stitching turnaround times.",
    ],
    buyingGuideSections: [
      {
        title: "Sheer vs blackout vs dim-out",
        body: "Sheers soften harsh glare while keeping daylight and privacy during the day. Blackout weaves block light and reduce heat for bedrooms, while dim-out fabrics offer softer darkening for living and dining spaces.",
      },
      {
        title: "Measuring width and fullness",
        body: "Tailored drapes need fullness—typically 2x to 2.5x the track or rod width—so the pleats hang naturally whether drawn open or closed. Our team checks exact window widths and sill clearances during a home visit (TODO OQ-11).",
      },
      {
        title: "Hardware, pelmets, and ceiling tracks",
        body: "Concealed ceiling tracks give floor-to-ceiling height in modern flats, whereas decorative rods work well over standard window frames. Hardware options are matched at your home measurement visit.",
      },
    ],
    faqIds: [
      "measure-at-home",
      "stitching-lead-time",
      "see-fabrics",
      "curtain-wash-care",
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
    buyingGuideTitle: "Blinds buying guide",
    buyingGuidePoints: [
      "Roller and zebra blinds suit compact windows, kitchens, and study nooks.",
      "Roman blinds bring soft tailored folds where full curtains feel bulky.",
      "TODO(OQ-11): Confirm hardware and installation scope for blinds.",
    ],
    buyingGuideSections: [
      {
        title: "Roller, zebra, and Roman profiles",
        body: "Roller blinds tuck neatly into window recesses; zebra blinds alternate sheer and opaque bands for quick light control; Roman blinds fold soft curtain fabric upward in crisp horizontal pleats.",
      },
      {
        title: "Inside-recess vs outside-frame fit",
        body: "An inside-recess mount keeps deep window sills clean and architectural, while an outside-frame mount minimises light gaps along the edges for bedrooms.",
      },
    ],
    faqIds: ["measure-at-home", "blinds-installation", "see-fabrics"],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot blinds photography",
  },
  {
    slug: "rugs-carpets",
    name: "Rugs & carpets",
    intro: "The piece that pulls a room together, underfoot.",
    rooms: ["living", "bedroom", "dining"],
    buyingGuideTitle: "Rugs & carpets buying guide",
    buyingGuidePoints: [
      "Anchor living room seating so at least the front legs of the sofa rest on the rug.",
      "Allow generous border clearance around dining chairs when pulled back.",
    ],
    buyingGuideSections: [
      {
        title: "Choosing proportions for living rooms",
        body: "A rug that is too small makes seating feel disconnected. Aim for a size wide enough to frame the sofa and side chairs with front legs resting comfortably on the pile.",
      },
      {
        title: "Weave density and everyday care",
        body: "Flat-woven cotton and low-pile blends handle high-traffic living and dining areas easily, while denser piles add warmth beside the bed.",
      },
    ],
    faqIds: ["see-fabrics", "areas-covered", "rug-care"],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot rug photography",
  },
  {
    slug: "bedsheets-quilts",
    name: "Bedsheets & quilts",
    intro: "Bedding you'll want to come home to.",
    rooms: ["bedroom", "kids"],
    buyingGuideTitle: "Bedsheets & quilts buying guide",
    buyingGuidePoints: [
      "Breathable combed cotton suits warm Deccan summers; layered quilts transition into cooler nights.",
      "Match mattress depth (including topper thickness) before selecting fitted or ready sheet sizes.",
    ],
    buyingGuideSections: [
      {
        title: "Weaves for year-round comfort",
        body: "Crisp percale breathes easily in warm weather, while sateen weaves feel smoother and slightly heavier with a subtle sheen.",
      },
      {
        title: "Sizing for deep mattresses and gifting",
        body: "Ready bedsheet sets and coordinated quilts work cleanly for master suites, kids' rooms, and occasion gifting such as griha pravesh or weddings.",
      },
    ],
    faqIds: ["see-fabrics", "areas-covered", "bedding-gifting"],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot bedding photography",
  },
  {
    slug: "sofa-covers",
    name: "Sofa covers",
    intro: "A new sofa feeling, without a new sofa.",
    rooms: ["living"],
    buyingGuideTitle: "Sofa covers buying guide",
    buyingGuidePoints: [
      "Choose textured upholstery weaves that resist pilling under daily family seating.",
      "Pair light neutral sofa fabrics with Omara Protect to help spills wipe away cleanly.",
    ],
    buyingGuideSections: [
      {
        title: "Refreshing existing seating",
        body: "Tailored sofa covers and upholstery updates let you shift the tone of a living room—from dark to airy linen or deep teal—without replacing a sound frame.",
      },
      {
        title: "Pairing with Omara Protect",
        body: "Sofas see daily chai, coffee, and children's spills. An in-home Omara Protect treatment keeps liquids beading on the surface while preserving the fabric's hand-feel.",
      },
    ],
    faqIds: ["protect-safety", "protect-feel", "measure-at-home"],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot sofa cover photography",
  },
  {
    slug: "decor",
    name: "Decor",
    intro: "The finishing details: cushions, throws and accents.",
    rooms: ["living", "bedroom", "dining", "kids"],
    buyingGuideTitle: "Decor accents guide",
    buyingGuidePoints: [
      "Mix 2–3 complementary textures (linen, velvet, silk-blend) within one calm colour story.",
      "Use cushion proportions—square and lumbar—to break up long sofa runs.",
    ],
    buyingGuideSections: [
      {
        title: "Layering cushions and throws",
        body: "Start with solid linen or cotton bases matching your curtains, then add a single accent tone—such as antique gold or deep teal—for visual depth without clutter.",
      },
    ],
    faqIds: ["see-fabrics", "areas-covered"],
    placeholderImageNote:
      "TODO(OQ-13): Awaiting showroom shoot decor photography",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
