"use client";

import { useMemo, useState } from "react";
import { categories } from "@/content/categories";
import type { CategorySlug, FabricItem, RoomId } from "@/content/types";
import { CollectionGrid } from "./CollectionGrid";
import { type CollectionFilterState, FilterBar } from "./FilterBar";

interface CollectionsExplorerProps {
  items: FabricItem[];
  fixedCategory?: CategorySlug;
  initialRoom?: RoomId | "all";
  initialCategory?: CategorySlug | "all";
}

export function CollectionsExplorer({
  items,
  fixedCategory,
  initialRoom = "all",
  initialCategory = "all",
}: CollectionsExplorerProps) {
  const defaultState: CollectionFilterState = {
    category: fixedCategory ?? initialCategory,
    room: initialRoom,
    colourFamily: "all",
    material: "all",
    style: "all",
  };

  const [filters, setFilters] = useState<CollectionFilterState>(defaultState);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const targetCategory = fixedCategory ?? filters.category;
      if (targetCategory !== "all" && item.category !== targetCategory)
        return false;
      if (filters.room !== "all" && !item.rooms.includes(filters.room))
        return false;
      if (
        filters.colourFamily !== "all" &&
        item.colourFamily !== filters.colourFamily
      )
        return false;
      if (filters.material !== "all" && item.material !== filters.material)
        return false;
      if (filters.style !== "all" && item.style !== filters.style) return false;
      return true;
    });
  }, [items, filters, fixedCategory]);

  const handleReset = () => {
    setFilters({
      category: fixedCategory ?? "all",
      room: "all",
      colourFamily: "all",
      material: "all",
      style: "all",
    });
  };

  return (
    <div className="space-y-8">
      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
        categories={categories}
        totalCount={filteredItems.length}
        hideCategoryFilter={Boolean(fixedCategory)}
      />
      <CollectionGrid items={filteredItems} onReset={handleReset} />
    </div>
  );
}
