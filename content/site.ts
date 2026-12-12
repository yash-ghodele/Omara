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
  agencyCredit: {
    label: "Built by The Creative Unit",
    shortName: "TCU",
  },
};
