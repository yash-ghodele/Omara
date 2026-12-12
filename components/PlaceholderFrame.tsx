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

const DARK_TONES: SwatchTone[] = ["teal", "teal-700", "maroon", "ink", "stone"];
const WARM_BRIGHT_TONES: SwatchTone[] = ["amber", "yellow"];

/**
 * Neutral, clearly labelled placeholder frame used when confirmed photography
 * has not yet been supplied in `public/` (no stock photos, no AI fake homes).
 */
export function PlaceholderFrame({
  label,
  caption,
  aspect = "4/5",
  tone = "sand",
  darkSurface = false,
  className = "",
}: PlaceholderFrameProps) {
  const isDark = darkSurface || DARK_TONES.includes(tone);
  const isWarmBright = !darkSurface && WARM_BRIGHT_TONES.includes(tone);
  const bgClass = darkSurface ? "bg-teal-700" : SWATCH_BG_CLASS[tone];
  const borderClass = isDark ? "border-white/25" : "border-line";
  const labelClass = isDark
    ? tone === "stone"
      ? "text-white"
      : "text-yellow"
    : isWarmBright
      ? "text-ink"
      : "text-teal";
  const captionClass = isDark
    ? "text-white"
    : isWarmBright
      ? "text-ink"
      : "text-ink";

  return (
    <div
      data-surface={isDark ? "dark" : undefined}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border p-4 ${ASPECT_CLASS[aspect]} ${bgClass} ${borderClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none h-[3px] w-12 rounded-full ${isDark ? "bg-yellow" : "bg-gold-gradient"}`}
      />
      <div className="mt-6 space-y-1.5">
        <p
          className={`pr-10 text-[11px] font-extrabold tracking-[0.12em] uppercase sm:pr-0 ${labelClass}`}
        >
          {label}
        </p>
        {caption ? (
          <p className={`line-clamp-3 text-xs leading-relaxed ${captionClass}`}>
            {caption}
          </p>
        ) : null}
      </div>
    </div>
  );
}
