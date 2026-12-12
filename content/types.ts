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

export type ColourFamily =
  "White & Cream" | "Teal & Sage" | "Warm Sand" | "Amber Gold" | "Ink & Stone";

export type SwatchTone =
  | "white"
  | "offwhite"
  | "sand"
  | "teal-50"
  | "teal"
  | "teal-700"
  | "yellow"
  | "amber"
  | "maroon"
  | "stone"
  | "ink";

export type StudioLayerKey = "curtains" | "sofa" | "rug" | "bedding";

export interface NavItem {
  label: string;
  href: string;
}

export interface RoomShowcase {
  id: RoomId;
  name: string;
  subtitle: string;
  categories: CategorySlug[];
  placeholderNote: string;
}

export interface BrandValue {
  title: string;
  line: string;
}

export interface ProfessionalSegment {
  id: "designers" | "hospitality" | "staging" | "resellers";
  label: string;
  summary: string;
  benefits: [string, string, string];
}

export interface StoryMilestone {
  phaseLabel: string;
  title: string;
  detail: string;
  pendingQuestionId?: string;
}

export interface SiteConfig {
  brandName: string;
  wordmarkLabel: string;
  eyebrowPositioning: string;
  legalEntityName: string; // TODO(OQ-16)
  gstNumber: string; // TODO(OQ-16)
  tagline: string;
  subline: string;
  closingHeadline: string;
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
  aboutOfficial: string;
  visionOfficial: string;
  missionOfficial: string;
  striveToList: string[];
  valuesOfficial: BrandValue[];
  rebrandHeadline: string;
  rebrandCopy: string;
  rebrandCopyWithHistory: string;
  protectHeadline: string;
  protectHinglish: string;
  protectSubline: string;
  studioTeaserTitle: string;
  studioTeaserSubline: string;
  visitBandHeadline: string;
  visitBandCopy: string;
  professionalsHeadline: string;
  professionalsSubline: string;
  professionalSegments: ProfessionalSegment[];
  protectWarrantyYears: number | null; // Derived strictly from PROTECT_WARRANTY_YEARS
  primaryNav: NavItem[];
  footerLinks: NavItem[];
  roomShowcases: RoomShowcase[];
  storyMilestones: StoryMilestone[];
  agencyCredit: {
    label: string;
    shortName: string;
  };
}

export interface CategoryGuideItem {
  title: string;
  body: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  intro: string;
  rooms: RoomId[];
  buyingGuideTitle: string;
  buyingGuidePoints: string[];
  buyingGuideSections: CategoryGuideItem[];
  faqIds: string[];
  placeholderImageNote: string; // TODO(OQ-13)
}

export interface FabricItem {
  id: string;
  name: string;
  category: CategorySlug;
  rooms: RoomId[];
  material: FabricMaterial;
  colourFamily: ColourFamily;
  style: FabricStyle;
  swatchTone: SwatchTone;
  description: string;
  isPlaceholder: boolean; // TODO(OQ-13)
  priceFrom?: number; // TODO(OQ-09) omitted unless confirmed
}

export interface StudioScene {
  id: RoomId;
  name: string;
  subtitle: string;
  layers: StudioLayerKey[];
  baseImageSrc: string;
  aiGenerated: boolean;
}

export interface StudioTextureAsset {
  material: FabricMaterial;
  label: string;
  src: string;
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
