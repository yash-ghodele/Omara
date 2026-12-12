import type { ServiceItem } from "./types";

export const services: ServiceItem[] = [
  {
    id: "measurement",
    slug: "home-measurement",
    title: "In-home measurement",
    promise: "Exact window and sofa measurements taken at your home.",
    steps: [
      "Book a home visit slot online or via WhatsApp.",
      "TODO(OQ-11): Confirm measurement fee / complimentary terms and areas covered.",
    ],
    icon: "ruler",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "stitching",
    slug: "custom-stitching",
    title: "Custom stitching",
    promise: "Pleats, headings and drapes tailored to your room proportions.",
    steps: [
      "Select fabric weight, lining (sheer or blackout), and pleat style.",
      "TODO(OQ-11): Confirm typical stitching turnaround time.",
    ],
    icon: "scissors",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "fitting",
    slug: "fitting-and-installation",
    title: "Fitting & installation",
    promise:
      "Tracks, rods, blinds and curtains hung neatly by our fitting team.",
    steps: [
      "Hardware check and alignment on site.",
      "TODO(OQ-11): Confirm installation terms for blinds and tracks.",
    ],
    icon: "wrench",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "styling",
    slug: "interior-styling",
    title: "Interior styling consultation",
    promise: "Calm guidance pairing curtains, rugs, bedding and sofa tones.",
    steps: [
      "Share room photos or visit the Jalna Road showroom.",
      "Review curated fabric combinations suited to your natural light.",
    ],
    icon: "sparkle",
  },
  {
    id: "whole-home",
    slug: "whole-home-furnishing",
    title: "Whole-home package",
    promise:
      "One coordinated team for new flat handovers and full-home updates.",
    steps: [
      "Room-by-room walk-through for living, bedrooms and dining.",
      "Single timeline from fabric selection through final hanging.",
    ],
    icon: "house",
  },
  {
    id: "protect",
    slug: "omara-protect",
    title: "OMARA Protect",
    promise: "At-home nano coating so spills bead up and wipe away.",
    steps: [
      "We inspect your curtains or sofas at home.",
      "We apply the coating on site.",
      "TODO(OQ-04): Confirm curing window in hours.",
      "Everyday spills wipe clean with a soft cloth.",
    ],
    icon: "shield",
    pendingQuestionId: "OQ-04",
  },
];
