import type { FabricItem } from "./types";

/**
 * Placeholder fabric catalog entries until Omara supplies confirmed SKUs & photography (TODO(OQ-13)).
 * Prices are omitted by default (TODO(OQ-09)).
 */
export const fabrics: FabricItem[] = [
  {
    id: "placeholder-sheer-ivory-linen",
    name: "TODO(OQ-13): Sheer Ivory Linen Curtain",
    category: "curtains",
    rooms: ["living", "dining"],
    material: "sheer",
    colourFamily: "Ivory & Cream",
    style: "minimal",
    isPlaceholder: true,
  },
  {
    id: "placeholder-blackout-teal-weave",
    name: "TODO(OQ-13): Deep Teal Blackout Drape",
    category: "curtains",
    rooms: ["bedroom", "living"],
    material: "blackout",
    colourFamily: "Teal & Sage",
    style: "modern",
    isPlaceholder: true,
  },
  {
    id: "placeholder-roller-oat-blind",
    name: "TODO(OQ-13): Textured Oat Roller Blind",
    category: "blinds",
    rooms: ["dining", "living"],
    material: "linen",
    colourFamily: "Warm Neutral",
    style: "modern",
    isPlaceholder: true,
  },
  {
    id: "placeholder-handwoven-rug",
    name: "TODO(OQ-13): Handwoven Living Rug",
    category: "rugs-carpets",
    rooms: ["living", "bedroom"],
    material: "cotton",
    colourFamily: "Linen & Sand",
    style: "classic",
    isPlaceholder: true,
  },
  {
    id: "placeholder-cotton-bedding",
    name: "TODO(OQ-13): Combed Cotton Bedsheet Set",
    category: "bedsheets-quilts",
    rooms: ["bedroom", "kids"],
    material: "cotton",
    colourFamily: "Ivory & Cream",
    style: "minimal",
    isPlaceholder: true,
  },
  {
    id: "placeholder-velvet-sofa-cover",
    name: "TODO(OQ-13): Tailored Textured Sofa Cover",
    category: "sofa-covers",
    rooms: ["living"],
    material: "velvet",
    colourFamily: "Warm Neutral",
    style: "classic",
    isPlaceholder: true,
  },
];
