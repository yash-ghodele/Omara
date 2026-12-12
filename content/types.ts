export type RoomId = "living" | "bedroom" | "dining" | "kids";

export type CategorySlug =
  | "curtains"
  | "blinds"
  | "rugs-carpets"
  | "bedsheets-quilts"
  | "sofa-covers"
  | "decor";

export type FabricMaterial =
  "sheer" | "blackout" | "velvet" | "linen" | "cotton" | "silk-blend";

export type FabricStyle = "classic" | "modern" | "minimal" | "festive";

export type StudioLayerKey = "curtains" | "sofa" | "rug" | "bedding";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  wordmarkLabel: string;
  legalEntityName: string; // TODO(OQ-16)
  gstNumber: string; // TODO(OQ-16)
  tagline: string;
  subline: string;
  cityPrimary: string;
  cityLegacy: string;
  area: string;
  streetAddress: string; // TODO(OQ-05)
  landmark: string; // TODO(OQ-05)
  parkingNote: string; // TODO(OQ-05)
  mapsUrl: string | null; // TODO(OQ-05)
  hours: string; // TODO(OQ-05)
  weeklyOff: string; // TODO(OQ-05)
  phoneDisplay: string; // TODO(OQ-05)
  phoneHref: string | null; // TODO(OQ-05)
  email: string; // TODO(OQ-05)
  instagramHandle: string; // TODO(OQ-07)
  instagramUrl: string | null; // TODO(OQ-07)
  googleBusinessUrl: string | null; // TODO(OQ-07)
  showFormerBrand: boolean; // Gate for OQ-06
  rebrandHeadline: string;
  rebrandCopy: string;
  rebrandCopyWithHistory: string;
  protectWarrantyYears: number | null; // Derived strictly from PROTECT_WARRANTY_YEARS
  primaryNav: NavItem[];
  footerLinks: NavItem[];
  agencyCredit: {
    label: string;
    shortName: string;
  };
}

export interface Category {
  slug: CategorySlug;
  name: string;
  intro: string;
  rooms: RoomId[];
  buyingGuideTitle: string;
  buyingGuidePoints: string[];
  placeholderImageNote: string; // TODO(OQ-13)
}

export interface FabricItem {
  id: string;
  name: string;
  category: CategorySlug;
  rooms: RoomId[];
  material: FabricMaterial;
  colourFamily: string;
  style: FabricStyle;
  isPlaceholder: boolean; // TODO(OQ-13)
  priceFrom?: number; // TODO(OQ-09) omitted unless confirmed
}

export interface StudioScene {
  id: RoomId;
  name: string;
  subtitle: string;
  layers: StudioLayerKey[];
  baseImageSrc?: string; // TODO: Phase 3 Studio layered assets
  aiGenerated: boolean;
}

export interface HomeProject {
  slug: string;
  title: string;
  area: string;
  room: RoomId;
  summary: string;
  productsUsed: CategorySlug[];
  customerQuote?: string; // TODO(OQ-10) never invented
  customerName?: string; // TODO(OQ-10) never invented
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  group: "ordering" | "measurement" | "fabrics" | "protect" | "delivery";
  question: string;
  answer: string;
  pendingQuestionId?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  promise: string;
  steps: string[];
  icon: "ruler" | "scissors" | "wrench" | "sparkle" | "house" | "shield";
  pendingQuestionId?: string;
}
