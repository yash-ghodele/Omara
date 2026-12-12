import type { FabricItem } from "@/content/types";
import { ProductCard } from "./ProductCard";

interface CollectionGridProps {
  items: FabricItem[];
  onReset?: () => void;
}

export function CollectionGrid({ items, onReset }: CollectionGridProps) {
  if (items.length === 0) {
    return (
      <div className="border-gold-500/40 bg-linen/30 rounded-[2px] border p-10 text-center">
        <p className="font-display text-charcoal text-3xl font-medium">
          No fabrics match that combination yet.
        </p>
        <p className="text-stone mt-2 text-sm">
          Try clearing one filter, or visit our Jalna Road showroom to browse
          full fabric books.
        </p>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="text-ivory mt-5 inline-flex min-h-11 items-center rounded-full bg-teal-900 px-6 py-2.5 text-sm font-medium transition-colors hover:bg-teal-700"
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
