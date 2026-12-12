import type { StudioScene } from "./types";

export const studioScenes: StudioScene[] = [
  {
    id: "living",
    name: "Living room",
    subtitle:
      "Curtains, sofa cover and rug layered in daylight or evening warm light.",
    layers: ["curtains", "sofa", "rug"],
    aiGenerated: true,
  },
  {
    id: "bedroom",
    name: "Bedroom",
    subtitle: "Sheer and blackout drapes paired with bedding and bedside rug.",
    layers: ["curtains", "bedding", "rug"],
    aiGenerated: true,
  },
  {
    id: "dining",
    name: "Dining",
    subtitle:
      "Full-height drapes and underfoot texture built for family gatherings.",
    layers: ["curtains", "rug"],
    aiGenerated: true,
  },
  {
    id: "kids",
    name: "Kids' room",
    subtitle:
      "Soft breathable cottons and easy-care fabrics suited for everyday play.",
    layers: ["curtains", "bedding", "rug"],
    aiGenerated: true,
  },
];
