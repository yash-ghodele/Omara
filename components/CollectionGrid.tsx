import type { FabricItem } from "@/content/types";
import { ProductCard } from "./ProductCard";

interface CollectionGridProps {
  items: FabricItem[];
  onReset?: () => void;
}

export function CollectionGrid({ items, onReset }: CollectionGridProps) {
  if (items.length === 0) {
    return (
      <div className="border-line bg-offwhite rounded-2xl border p-10 text-center">
        <p className="font-display text-maroon text-3xl font-medium italic">
          No fabrics match that combination yet.
        </p>
        <p className="text-ink mt-2 text-sm">
          Try clearing one filter, or visit our Jalna Road showroom to browse
          full fabric books.
        </p>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="bg-teal mt-5 inline-flex min-h-12 items-center rounded-full px-7 py-2.5 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
          >
            Reset filters
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
}
