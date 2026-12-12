"use client";

import { motion } from "motion/react";
import { OMARA_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface SectionTitleProps {
  as?: "h1" | "h2" | "h3";
  eyebrow?: string;
  title: string;
  surface?: "light" | "dark";
  titleTone?: "default" | "yellow";
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  as = "h2",
  eyebrow,
  title,
  surface = "light",
  titleTone = "default",
  align = "left",
  className = "",
}: SectionTitleProps) {
  const reducedMotion = useReducedMotion();

  const headingColor =
    surface === "dark"
      ? titleTone === "yellow"
        ? "text-yellow"
        : "text-white"
      : "text-maroon";

  const eyebrowColor = surface === "dark" ? "text-yellow" : "text-teal";

  const sizeClass =
    as === "h1"
      ? "text-[44px] leading-[1.05] md:text-[72px] lg:text-[84px]"
      : as === "h3"
        ? "text-[24px] leading-snug md:text-[32px]"
        : "text-[34px] leading-[1.1] md:text-[56px]";

  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";
  const HeadingTag = as;

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow ? (
        <p
          className={`text-xs font-extrabold tracking-[0.12em] uppercase md:text-[13px] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={`${eyebrow ? "mt-3" : ""} font-display font-medium italic ${sizeClass} ${headingColor}`}
      >
        {title}
      </HeadingTag>

      {reducedMotion ? (
        <div aria-hidden="true" className="title-underline mt-4" />
      ) : (
        <motion.div
          aria-hidden="true"
          className="title-underline mt-4 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15, ease: OMARA_EASE }}
        />
      )}
    </div>
  );
}
