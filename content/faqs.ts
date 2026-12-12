import type { FaqItem } from "./types";

export const faqs: FaqItem[] = [
  {
    id: "see-fabrics",
    group: "ordering",
    question: "Can I see fabrics before deciding?",
    answer:
      "Visit our showroom on Jalna Road, CIDCO to touch full-height curtains and room sets in person. TODO(OQ-11): Confirm whether home swatch visits are also offered.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "bedding-gifting",
    group: "ordering",
    question:
      "Do you put together bedsheets and rugs for housewarmings or weddings?",
    answer:
      "Yes—bedsheets, quilts, rugs and cushion accents can be paired in our showroom for griha pravesh, Diwali, or wedding gifting. TODO(OQ-11): Confirm gift packaging options.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "measure-at-home",
    group: "measurement",
    question: "Do you come home to measure?",
    answer:
      "TODO(OQ-11): Confirm home measurement availability, city areas covered, and whether visits are complimentary.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "stitching-lead-time",
    group: "measurement",
    question: "How long does stitching and fitting take?",
    answer:
      "TODO(OQ-11): Confirm standard stitching and installation turnaround times with OMARA.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "blinds-installation",
    group: "measurement",
    question: "Do you install curtain rods, ceiling tracks, and blinds?",
    answer:
      "TODO(OQ-11): Confirm hardware supply and installation scope for blinds, tracks, and rods.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "curtain-wash-care",
    group: "fabrics",
    question: "How should sheer and blackout curtains be cleaned?",
    answer:
      "Gentle vacuuming keeps dust from settling into pleats; wash or dry-clean care depends on the specific weave and lining selected. Care instructions are provided with every fabric.",
  },
  {
    id: "rug-care",
    group: "fabrics",
    question: "How do I maintain handwoven rugs and carpets?",
    answer:
      "Rotate rugs periodically for even light and foot traffic exposure, blot fresh spills promptly without rubbing, and use gentle suction vacuuming without stiff beater bars.",
  },
  {
    id: "protect-safety",
    group: "protect",
    question: "Is OMARA Protect safe for kids and pets?",
    answer:
      "TODO(OQ-04): Confirm safety data sheet, curing time, and product details from the coating supplier.",
    pendingQuestionId: "OQ-04",
  },
  {
    id: "protect-feel",
    group: "protect",
    question: "Does Protect change how the fabric feels?",
    answer:
      "No, the fabric breathes and feels the same (TODO(OQ-04): verify against the coating product specification sheet).",
    pendingQuestionId: "OQ-04",
  },
  {
    id: "protect-duration",
    group: "protect",
    question: "How long does Protect last?",
    answer:
      "TODO(OQ-03): Confirm written warranty duration and re-coating guidelines before publishing.",
    pendingQuestionId: "OQ-03",
  },
  {
    id: "areas-covered",
    group: "delivery",
    question: "Which areas of the city do you cover?",
    answer:
      "TODO(OQ-11): Confirm service coverage across Chhatrapati Sambhajinagar (Aurangabad) and surrounding areas.",
    pendingQuestionId: "OQ-11",
  },
  {
    id: "delivery-charges",
    group: "delivery",
    question: "Are there separate delivery or fitting charges?",
    answer:
      "TODO(OQ-11): Confirm delivery and installation charge structure with OMARA.",
    pendingQuestionId: "OQ-11",
  },
];

export const faqGroupLabels: Record<FaqItem["group"], string> = {
  ordering: "Ordering",
  measurement: "Measurement & fitting",
  fabrics: "Fabrics & care",
  protect: "OMARA Protect",
  delivery: "Delivery",
};
