import type { FaqItem } from "./types";

export const faqs: FaqItem[] = [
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
      "TODO(OQ-11): Confirm standard stitching and installation turnaround times with Omara.",
    pendingQuestionId: "OQ-11",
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
    id: "protect-safety",
    group: "protect",
    question: "Is Omara Protect safe for kids and pets?",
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
    id: "see-fabrics",
    group: "ordering",
    question: "Can I see fabrics before deciding?",
    answer:
      "Visit our showroom on Jalna Road, CIDCO to feel styled room sets in person. TODO(OQ-11): Confirm whether home swatch visits are also offered.",
    pendingQuestionId: "OQ-11",
  },
];
