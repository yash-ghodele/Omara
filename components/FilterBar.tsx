"use client";

import type {
  Category,
  CategorySlug,
  ColourFamily,
  FabricMaterial,
  FabricStyle,
  RoomId,
} from "@/content/types";

export interface CollectionFilterState {
  category: CategorySlug | "all";
  room: RoomId | "all";
  colourFamily: ColourFamily | "all";
  material: FabricMaterial | "all";
  style: FabricStyle | "all";
}

interface FilterBarProps {
  filters: CollectionFilterState;
  onChange: (next: CollectionFilterState) => void;
  onReset: () => void;
  categories: Category[];
  totalCount: number;
  hideCategoryFilter?: boolean;
}

const ROOM_OPTIONS: { value: RoomId | "all"; label: string }[] = [
  { value: "all", label: "All rooms" },
  { value: "living", label: "Living room" },
  { value: "bedroom", label: "Bedroom" },
  { value: "dining", label: "Dining" },
  { value: "kids", label: "Kids' room" },
];

const COLOUR_OPTIONS: (ColourFamily | "all")[] = [
  "all",
  "White & Cream",
  "Teal & Sage",
  "Warm Sand",
  "Amber Gold",
  "Ink & Stone",
];

const MATERIAL_OPTIONS: { value: FabricMaterial | "all"; label: string }[] = [
  { value: "all", label: "All fabrics" },
  { value: "sheer", label: "Sheer" },
  { value: "blackout", label: "Blackout" },
  { value: "velvet", label: "Velvet" },
  { value: "linen", label: "Linen" },
  { value: "cotton", label: "Cotton" },
  { value: "silk-blend", label: "Silk-blend" },
];

const STYLE_OPTIONS: { value: FabricStyle | "all"; label: string }[] = [
  { value: "all", label: "All styles" },
  { value: "classic", label: "Classic" },
  { value: "modern", label: "Modern" },
  { value: "minimal", label: "Minimal" },
  { value: "festive", label: "Festive" },
];

export function FilterBar({
  filters,
  onChange,
  onReset,
  categories,
  totalCount,
  hideCategoryFilter = false,
}: FilterBarProps) {
  const hasActiveFilter =
    (!hideCategoryFilter && filters.category !== "all") ||
    filters.room !== "all" ||
    filters.colourFamily !== "all" ||
    filters.material !== "all" ||
    filters.style !== "all";

  return (
    <div
      aria-label="Collection filters"
      className="border-line z-20 rounded-2xl border bg-white/95 p-4 backdrop-blur-sm md:sticky md:top-[74px] md:p-5"
    >
      {!hideCategoryFilter && (
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...filters, category: "all" })}
            aria-pressed={filters.category === "all"}
            className={`min-h-11 rounded-full border px-4 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors ${
              filters.category === "all"
                ? "border-teal bg-teal text-white"
                : "border-line bg-offwhite text-ink hover:bg-teal-50"
            }`}
          >
            All categories
          </button>
          {categories.map((cat) => {
            const active = filters.category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onChange({ ...filters, category: cat.slug })}
                aria-pressed={active}
                className={`min-h-11 rounded-full border px-4 py-2 text-xs font-extrabold tracking-[0.04em] transition-colors ${
                  active
                    ? "border-teal bg-teal text-white"
                    : "border-line bg-offwhite text-ink hover:bg-teal-50"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1">
          <span className="text-stone text-[11px] font-extrabold tracking-[0.12em] uppercase">
            Room
          </span>
          <select
            value={filters.room}
            onChange={(e) =>
              onChange({ ...filters, room: e.target.value as RoomId | "all" })
            }
            className="border-line text-ink min-h-11 rounded-xl border bg-white px-3 text-sm"
          >
            {ROOM_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-stone text-[11px] font-extrabold tracking-[0.12em] uppercase">
            Colour family
          </span>
          <select
            value={filters.colourFamily}
            onChange={(e) =>
              onChange({
                ...filters,
                colourFamily: e.target.value as ColourFamily | "all",
              })
            }
            className="border-line text-ink min-h-11 rounded-xl border bg-white px-3 text-sm"
          >
            {COLOUR_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "all" ? "All colours" : opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-stone text-[11px] font-extrabold tracking-[0.12em] uppercase">
            Fabric
          </span>
          <select
            value={filters.material}
            onChange={(e) =>
              onChange({
                ...filters,
                material: e.target.value as FabricMaterial | "all",
              })
            }
            className="border-line text-ink min-h-11 rounded-xl border bg-white px-3 text-sm"
          >
            {MATERIAL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-stone text-[11px] font-extrabold tracking-[0.12em] uppercase">
            Style
          </span>
          <select
            value={filters.style}
            onChange={(e) =>
              onChange({
                ...filters,
                style: e.target.value as FabricStyle | "all",
              })
            }
            className="border-line text-ink min-h-11 rounded-xl border bg-white px-3 text-sm"
          >
            {STYLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="border-line mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        <p
          aria-live="polite"
          className="text-stone inline-flex items-center gap-2 text-xs font-medium"
        >
          Showing{" "}
          <span className="bg-teal text-yellow inline-flex items-center rounded-full px-2.5 py-0.5 font-extrabold">
            {totalCount}
          </span>{" "}
          {totalCount === 1 ? "fabric" : "fabrics"}
        </p>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onReset}
            className="text-teal min-h-11 px-2 text-xs font-extrabold tracking-[0.04em] underline underline-offset-4 hover:text-teal-700"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
