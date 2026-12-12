import type { SwatchTone } from "@/content/types";
import { SWATCH_BG_CLASS } from "@/lib/swatch";

interface PlaceholderFrameProps {
  label: string;
  caption?: string;
  aspect?: "4/5" | "3/2" | "9/16" | "1/1" | "16/9";
  tone?: SwatchTone;
  darkSurface?: boolean;
  className?: string;
}

const ASPECT_CLASS: Record<
  NonNullable<PlaceholderFrameProps["aspect"]>,
  string
> = {
  "4/5": "aspect-[4/5]",
  "3/2": "aspect-[3/2]",
  "9/16": "aspect-[9/16]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
};

const DARK_TONES: SwatchTone[] = ["teal-900", "teal-700", "charcoal"];

/**
 * Neutral, clearly labelled placeholder frame used when confirmed photography
 * has not yet been supplied in `public/` (no stock photos, no AI fake homes).
 */
export function PlaceholderFrame({
  label,
  caption,
  aspect = "4/5",
  tone = "linen",
  darkSurface = false,
  className = "",
}: PlaceholderFrameProps) {
  const isDark = darkSurface || DARK_TONES.includes(tone);
  const bgClass = darkSurface ? "bg-teal-700/60" : SWATCH_BG_CLASS[tone];
  const borderClass = isDark ? "border-gold-300/35" : "border-gold-500/40";
  const labelClass = isDark ? "text-gold-300" : "text-charcoal";
  const captionClass = isDark ? "text-ivory/90" : "text-charcoal/85";

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[2px] border p-4 ${ASPECT_CLASS[aspect]} ${bgClass} ${borderClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none h-px w-10 ${isDark ? "bg-gold-300/50" : "bg-gold-500/60"}`}
      />
      <div className="space-y-1.5">
        <p
          className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${labelClass}`}
        >
          {label}
        </p>
        {caption ? (
          <p className={`text-xs leading-relaxed ${captionClass}`}>{caption}</p>
        ) : null}
      </div>
    </div>
  );
}
