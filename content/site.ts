import type { SiteConfig } from "./types";

function parseWarrantyYears(raw: string | undefined): number | null {
  if (!raw) return null;
  const parsed = Number.parseInt(raw.trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export const siteConfig: SiteConfig = {
  brandName: "OMARA Home Furnishings",
  wordmarkLabel: "OMARA",
  eyebrowPositioning: "PREMIUM INTERIOR DÉCOR",
  legalEntityName: "TODO(OQ-16): Legal entity name pending confirmation",
  gstNumber: "TODO(OQ-16): GSTIN pending confirmation",
  tagline: "Designed for homes with taste.",
  subline:
    "Curtains, blinds, rugs, bedding and sofa covers, chosen with you and fitted in your home. From our showroom on Jalna Road.",
  closingHeadline: "Your home, finished beautifully.",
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
  showFormerBrand: false, // TODO(OQ-06): Keep false unless OMARA confirms written approval
  aboutOfficial:
    "OMARA is a premium interior décor brand crafted for modern homes that seek elegance, comfort, and timeless aesthetics. From luxurious curtains and sophisticated bedsets to refined carpets and home styling essentials, OMARA transforms everyday spaces into beautifully curated living experiences.",
  visionOfficial:
    "To become a trusted premium home décor brand that inspires people to create warm, elegant, and aesthetically timeless living spaces.",
  missionOfficial:
    "OMARA aims to deliver premium-quality home décor products that combine comfort, luxury, and modern design while making sophisticated interiors accessible for every home.",
  striveToList: [
    "Create products with exceptional fabric quality and craftsmanship",
    "Bring elegance and functionality together",
    "Offer timeless designs that enhance modern lifestyles",
    "Build long-lasting trust through quality and customer experience",
  ],
  valuesOfficial: [
    {
      title: "Elegance",
      line: "Every product is designed to add sophistication and beauty to interiors.",
    },
    {
      title: "Comfort",
      line: "We believe a beautiful home should also feel warm, cozy, and welcoming.",
    },
    {
      title: "Quality Craftsmanship",
      line: "Attention to detail and premium materials define every OMARA product.",
    },
    {
      title: "Timeless Design",
      line: "Our collections are created to stay stylish beyond trends.",
    },
    {
      title: "Modern Luxury",
      line: "Affordable luxury designed for contemporary homes and lifestyles.",
    },
  ],
  rebrandHeadline: "A new name for beautiful homes.",
  rebrandCopy:
    "OMARA brings together a curated range, a real showroom and people who come to your home to get every detail right.",
  rebrandCopyWithHistory:
    "A new name. The same hands. For years you knew us as Sheetal Decor. Today we are OMARA: the same showroom, the same craft, a sharper eye for beautiful homes.",
  protectHeadline: "Fabric that stays new.",
  protectHinglish: "Chai, coffee, paani. Sab phisal jaata hai.",
  protectSubline:
    "OMARA Protect makes curtains and sofas shrug off spills, coated at your home.",
  studioTeaserTitle: "See it in your room before you choose.",
  studioTeaserSubline:
    "Mix fabrics, switch the light, and save the look you love.",
  visitBandHeadline: "Come feel the fabrics.",
  visitBandCopy:
    "Our showroom on Jalna Road, CIDCO has room sets styled to touch, sit in and imagine.",
  professionalsHeadline: "Made for people who make spaces beautiful.",
  professionalsSubline:
    "A curated premium range, fabric sampling, and dependable made-to-measure fitting for residential and commercial projects across Chhatrapati Sambhajinagar (Aurangabad).",
  professionalSegments: [
    {
      id: "designers",
      label: "Interior designers & stylists",
      summary:
        "Curated drapery books, coordinated upholstery, and dependable execution.",
      benefits: [
        "Curated premium range and swatch sampling in one showroom",
        "Made-to-measure stitching with clean pleat, track, and blind specs",
        "Dedicated point of contact for client showroom walk-throughs (TODO OQ-14)",
      ],
    },
    {
      id: "hospitality",
      label: "Boutique hotels & luxury stays",
      summary:
        "Blackout drapes, acoustic textures, and crisp bedding built for hospitality.",
      benefits: [
        "Consistent room-to-room blackout, sheer, and quilt sets",
        "On-site OMARA Protect coating for high-use lobby and guest seating",
        "Scheduled measurement and clean site installation (TODO OQ-14)",
      ],
    },
    {
      id: "staging",
      label: "Real estate staging",
      summary:
        "Warm, timeless room dressing for show flats and handover residences.",
      benefits: [
        "Turnkey curtain, blind, rug, and bedding pairings for model apartments",
        "Calm neutral palettes aligned with contemporary architecture",
        "Coordinated whole-flat measurement and fitting timelines (TODO OQ-14)",
      ],
    },
    {
      id: "resellers",
      label: "Home décor resellers",
      summary:
        "Reliable fabric sourcing and finishing support from a local showroom.",
      benefits: [
        "Access to coordinated curtains, bedsheets, rugs, and accent collections",
        "Consistent tailoring standards and finishing oversight",
        "Direct showroom coordination in Chhatrapati Sambhajinagar (TODO OQ-14)",
      ],
    },
  ],
  protectWarrantyYears: parseWarrantyYears(process.env.PROTECT_WARRANTY_YEARS),
  primaryNav: [
    { label: "Collections", href: "/collections" },
    { label: "Room Studio", href: "/studio" },
    { label: "OMARA Protect", href: "/protect" },
    { label: "Real Homes", href: "/homes" },
    { label: "Our Story", href: "/story" },
    { label: "Visit", href: "/visit" },
  ],
  footerLinks: [
    { label: "Collections", href: "/collections" },
    { label: "Room Studio", href: "/studio" },
    { label: "OMARA Protect", href: "/protect" },
    { label: "Services", href: "/services" },
    { label: "For professionals", href: "/trade" },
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
        "TODO(OQ-06): Founding year and early milestone details will be added once confirmed in writing by OMARA.",
      pendingQuestionId: "OQ-06",
    },
    {
      phaseLabel: "The Showroom · Jalna Road, CIDCO",
      title: "Styled room sets you can touch in person",
      detail:
        "Rather than picking from small catalogue swatches alone, our showroom lets families experience full-height drapes, sofa textures, rugs and bedding together.",
    },
    {
      phaseLabel: "Today · OMARA Home Furnishings",
      title: "A new name for beautiful homes.",
      detail:
        "OMARA brings together a curated range, a real showroom, and an in-home team for measurement, stitching, fitting and OMARA Protect fabric care.",
    },
  ],
  agencyCredit: {
    label: "Built by The Creative Unit",
    shortName: "TCU",
  },
};
