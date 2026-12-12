import type { StudioScene, StudioTextureAsset } from "./types";

export const studioScenes: StudioScene[] = [
  {
    id: "living",
    name: "Living room",
    subtitle:
      "Curtains, sofa cover and rug layered in daylight or evening warm light.",
    layers: ["curtains", "sofa", "rug"],
    baseImageSrc: "/studio/scenes/living.webp",
    aiGenerated: true,
  },
  {
    id: "bedroom",
    name: "Bedroom",
    subtitle: "Sheer and blackout drapes paired with bedding and bedside rug.",
    layers: ["curtains", "bedding", "rug"],
    baseImageSrc: "/studio/scenes/bedroom.webp",
    aiGenerated: true,
  },
  {
    id: "dining",
    name: "Dining",
    subtitle:
      "Full-height drapes and underfoot texture built for family gatherings.",
    layers: ["curtains", "rug"],
    baseImageSrc: "/studio/scenes/dining.webp",
    aiGenerated: true,
  },
  {
    id: "kids",
    name: "Kids' room",
    subtitle:
      "Soft breathable cottons and easy-care fabrics suited for everyday play.",
    layers: ["curtains", "bedding", "rug"],
    baseImageSrc: "/studio/scenes/kids.webp",
    aiGenerated: true,
  },
];

export const studioTextures: StudioTextureAsset[] = [
  {
    material: "sheer",
    label: "Sheer ivory linen weave",
    src: "/studio/textures/sheer.webp",
    aiGenerated: true,
  },
  {
    material: "blackout",
    label: "Deep teal blackout weave",
    src: "/studio/textures/blackout.webp",
    aiGenerated: true,
  },
  {
    material: "velvet",
    label: "Charcoal-taupe upholstery velvet",
    src: "/studio/textures/velvet.webp",
    aiGenerated: true,
  },
  {
    material: "linen",
    label: "Natural warm oat linen",
    src: "/studio/textures/linen.webp",
    aiGenerated: true,
  },
  {
    material: "cotton",
    label: "Combed ivory cotton percale",
    src: "/studio/textures/cotton.webp",
    aiGenerated: true,
  },
  {
    material: "silk-blend",
    label: "Antique gold silk-blend weave",
    src: "/studio/textures/silk-blend.webp",
    aiGenerated: true,
  },
];
