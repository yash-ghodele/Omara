import type { SiteConfig } from "./types";

function parseWarrantyYears(raw: string | undefined): number | null {
  if (!raw) return null;
  const parsed = Number.parseInt(raw.trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export const siteConfig: SiteConfig = {
  brandName: "Omara Home Furnishings",
  wordmarkLabel: "OMARA",
  legalEntityName: "TODO(OQ-16): Legal entity name pending confirmation",
  gstNumber: "TODO(OQ-16): GSTIN pending confirmation",
  tagline: "Designed for homes with taste.",
  subline:
    "Curtains, blinds, rugs, bedding and sofa covers, chosen with you and fitted in your home. From our showroom on Jalna Road.",
  cityPrimary: "Chhatrapati Sambhajinagar",
  cityLegacy: "Aurangabad",
  area: "Jalna Road, CIDCO",
  streetAddress:
    "TODO(OQ-05): Full street address on Jalna Road, CIDCO pending confirmation",
  landmark: "TODO(OQ-05): Nearest landmark pending confirmation",
  parkingNote: "TODO(OQ-05): Parking note pending confirmation",
  mapsUrl: null, // TODO(OQ-05): Confirmed Google Maps pin link pending
  hours: "TODO(OQ-05): Showroom hours pending confirmation",
  weeklyOff: "TODO(OQ-05): Weekly off pending confirmation",
  phoneDisplay: "TODO(OQ-05): Showroom phone pending confirmation",
  phoneHref: null, // TODO(OQ-05): Confirmed tel:+91... link pending
  email: "TODO(OQ-05): Contact email pending confirmation",
  instagramHandle:
    "TODO(OQ-07): Confirm @omara_homefurnishings vs @omara_furnishings",
  instagramUrl: null, // TODO(OQ-07): Confirmed Instagram URL pending
  googleBusinessUrl: null, // TODO(OQ-07): Confirmed Google Business Profile link pending
  showFormerBrand: false, // TODO(OQ-06): Keep false unless Omara confirms written approval
  rebrandHeadline: "A new name for beautiful homes.",
  rebrandCopy:
    "Omara brings together a curated range, a real showroom and people who come to your home to get every detail right.",
  rebrandCopyWithHistory:
    "A new name. The same hands. For years you knew us as Sheetal Decor. Today we are Omara: the same showroom, the same craft, a sharper eye for beautiful homes.",
  protectHeadline: "Fabric that stays new.",
  protectHinglish: "Chai, coffee, paani. Sab phisal jaata hai.",
  protectSubline:
    "Omara Protect makes curtains and sofas shrug off spills, coated at your home.",
  studioTeaserTitle: "See it in your room before you choose.",
  studioTeaserSubline:
    "Mix fabrics, switch the light, and save the look you love.",
  visitBandHeadline: "Come feel the fabrics.",
  visitBandCopy:
    "Our showroom on Jalna Road, CIDCO has room sets styled to touch, sit in and imagine.",
  protectWarrantyYears: parseWarrantyYears(process.env.PROTECT_WARRANTY_YEARS),
  primaryNav: [
    { label: "Collections", href: "/collections" },
    { label: "Room Studio", href: "/studio" },
    { label: "Omara Protect", href: "/protect" },
    { label: "Real Homes", href: "/homes" },
    { label: "Our Story", href: "/story" },
    { label: "Visit", href: "/visit" },
  ],
  footerLinks: [
    { label: "Collections", href: "/collections" },
    { label: "Room Studio", href: "/studio" },
    { label: "Omara Protect", href: "/protect" },
    { label: "Services", href: "/services" },
    { label: "For Trade", href: "/trade" },
    { label: "Visit Showroom", href: "/visit" },
    { label: "Book a Visit", href: "/book" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  roomShowcases: [
    {
      id: "living",
      name: "Living room",
      subtitle: "Layered drapes, tailored sofa covers, and rugs underfoot.",
      categories: [
        "curtains",
        "blinds",
        "sofa-covers",
        "rugs-carpets",
        "decor",
      ],
      placeholderNote: "TODO(OQ-17): Showroom living room set photograph",
    },
    {
      id: "bedroom",
      name: "Bedroom",
      subtitle: "Restful blackouts, airy sheers, bedsheets and quilts.",
      categories: [
        "curtains",
        "blinds",
        "bedsheets-quilts",
        "rugs-carpets",
        "decor",
      ],
      placeholderNote: "TODO(OQ-17): Showroom bedroom set photograph",
    },
    {
      id: "dining",
      name: "Dining",
      subtitle:
        "Light-filtering pleats, clean-line blinds, and easy-care surfaces.",
      categories: ["curtains", "blinds", "rugs-carpets", "decor"],
      placeholderNote: "TODO(OQ-17): Showroom dining vignette photograph",
    },
    {
      id: "kids",
      name: "Kids' room",
      subtitle:
        "Breathable combed cottons, calm tones, and spill-ready protection.",
      categories: ["curtains", "bedsheets-quilts", "decor"],
      placeholderNote:
        "TODO(OQ-17): Showroom kids' room fabric pairing photograph",
    },
  ],
  storyMilestones: [
    {
      phaseLabel: "Origins · TODO(OQ-06)",
      title: "Built around craft and personal guidance",
      detail:
        "TODO(OQ-06): Founding year and early milestone details will be added once confirmed in writing by Omara.",
      pendingQuestionId: "OQ-06",
    },
    {
      phaseLabel: "The Showroom · Jalna Road, CIDCO",
      title: "Styled room sets you can touch in person",
      detail:
        "Rather than picking from small catalogue swatches alone, our showroom lets families experience full-height drapes, sofa textures, rugs and bedding together.",
    },
    {
      phaseLabel: "Today · Omara Home Furnishings",
      title: "A new name for beautiful homes.",
      detail:
        "Omara brings together a curated range, a real showroom, and an in-home team for measurement, stitching, fitting and Omara Protect fabric care.",
    },
  ],
  agencyCredit: {
    label: "Built by The Creative Unit",
    shortName: "TCU",
  },
};
