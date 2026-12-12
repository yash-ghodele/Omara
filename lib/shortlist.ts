import type { CategorySlug, FabricMaterial, SwatchTone } from "@/content/types";

export interface ShortlistEntry {
  id: string;
  kind: "fabric" | "studio-look";
  name: string;
  category?: CategorySlug;
  material?: FabricMaterial;
  colourFamily?: string;
  swatchTone: SwatchTone;
  addedAt: string;
}

const SHORTLIST_STORAGE_KEY = "omara_shortlist_v1";

const V1_TONE_MAP: Record<string, SwatchTone> = {
  ivory: "white",
  linen: "sand",
  "teal-100": "teal-50",
  "teal-900": "teal",
  "gold-300": "yellow",
  "gold-500": "amber",
  charcoal: "ink",
};

const VALID_TONES = new Set<SwatchTone>([
  "white",
  "offwhite",
  "sand",
  "teal-50",
  "teal",
  "teal-700",
  "yellow",
  "amber",
  "maroon",
  "stone",
  "ink",
]);

function normalizeTone(raw: string | undefined): SwatchTone {
  if (!raw) return "sand";
  if (VALID_TONES.has(raw as SwatchTone)) return raw as SwatchTone;
  return V1_TONE_MAP[raw] ?? "sand";
}

let cachedRaw: string | null = null;
let cachedItems: ShortlistEntry[] = [];
const EMPTY_LIST: ShortlistEntry[] = [];
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

export function getShortlistSnapshot(): ShortlistEntry[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_LIST;
      return cachedItems;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      cachedItems = parsed
        .filter(
          (item): item is ShortlistEntry =>
            typeof item === "object" &&
            item !== null &&
            typeof (item as ShortlistEntry).id === "string" &&
            typeof (item as ShortlistEntry).name === "string"
        )
        .map((item) => ({
          ...item,
          swatchTone: normalizeTone(item.swatchTone),
        }));
      return cachedItems;
    }
    cachedItems = EMPTY_LIST;
    return cachedItems;
  } catch {
    cachedItems = EMPTY_LIST;
    return cachedItems;
  }
}

export function getShortlistServerSnapshot(): ShortlistEntry[] {
  return EMPTY_LIST;
}

function writeShortlist(items: ShortlistEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedItems = items;
  } catch {
    cachedItems = items;
  }
  notifyListeners();
}

export function subscribeShortlist(callback: () => void): () => void {
  listeners.add(callback);
  if (typeof window === "undefined") {
    return () => listeners.delete(callback);
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === SHORTLIST_STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToShortlist(entry: Omit<ShortlistEntry, "addedAt">): void {
  const current = getShortlistSnapshot();
  if (current.some((item) => item.id === entry.id)) return;
  writeShortlist([...current, { ...entry, addedAt: new Date().toISOString() }]);
}

export function removeFromShortlist(id: string): void {
  const current = getShortlistSnapshot();
  writeShortlist(current.filter((item) => item.id !== id));
}

export function clearShortlist(): void {
  writeShortlist([]);
}

export function formatShortlistSummary(items: ShortlistEntry[]): string {
  return items.map((item) => item.name).join(", ");
}
