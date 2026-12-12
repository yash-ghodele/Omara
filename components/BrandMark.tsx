import Image from "next/image";

interface BrandMarkProps {
  tone?: "dark" | "light";
  variant?: "wordmark" | "primary" | "logomark";
  priority?: boolean;
}

/**
 * Temporary traced SVG lockups from OMARA Brand Guidelines PDF (TODO OQ-02b).
 * Replace src paths with official supplied SVG vectors once received.
 */
export function BrandMark({
  tone = "dark",
  variant = "wordmark",
  priority = false,
}: BrandMarkProps) {
  if (variant === "logomark") {
    return (
      <Image
        src="/brand/logomark-temp.svg"
        alt="OMARA logomark"
        width={40}
        height={40}
        priority={priority}
        className="h-9 w-9 object-contain"
      />
    );
  }

  if (variant === "primary") {
    const src =
      tone === "light"
        ? "/brand/primary-logo-light-temp.svg"
        : "/brand/primary-logo-temp.svg";
    return (
      <Image
        src={src}
        alt="OMARA Home Furnishings"
        width={180}
        height={110}
        priority={priority}
        className="h-24 w-auto object-contain"
      />
    );
  }

  const wordmarkSrc =
    tone === "light"
      ? "/brand/wordmark-white-temp.svg"
      : "/brand/wordmark-temp.svg";

  return (
    <Image
      src={wordmarkSrc}
      alt="OMARA Home Furnishings"
      width={150}
      height={40}
      priority={priority}
      className="h-7 w-[108px] object-contain sm:h-8 sm:w-[126px]"
    />
  );
}
