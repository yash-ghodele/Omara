import Image from "next/image";

interface BrandMarkProps {
  tone?: "dark" | "light";
  size?: "header" | "footer";
}

/**
 * Official Omara Home Furnishings logo lockup.
 * On dark teal surfaces (Hero top, MobileMenu, Footer), wraps in an ivory plate so the
 * original teal/black/gold artwork preserves full contrast without altering brand colours.
 */
export function BrandMark({ tone = "dark", size = "header" }: BrandMarkProps) {
  const heightClass =
    size === "footer" ? "h-14 w-auto sm:h-16" : "h-10 w-auto sm:h-11";

  const logo = (
    <Image
      src="/brand/omara-logo.png"
      alt="Omara Home Furnishings"
      width={1000}
      height={587}
      priority={size === "header"}
      className={`${heightClass} object-contain`}
    />
  );

  if (tone === "light") {
    return (
      <span className="border-gold-500/40 bg-ivory inline-flex items-center rounded-[2px] border px-3 py-1.5 shadow-xs">
        {logo}
      </span>
    );
  }

  return <span className="inline-flex items-center">{logo}</span>;
}
