"use client";

import { motion } from "motion/react";
import { OMARA_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface StripeDividerProps {
  className?: string;
}

/**
 * Signature OMARA double stripe divider (teal 16 px + yellow 8 px on desktop,
 * stacked horizontally on mobile). Yellow band follows teal by 120 ms.
 */
export function StripeDivider({ className = "" }: StripeDividerProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div aria-hidden="true" className={`stripe-divider ${className}`}>
        <span />
        <span />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`stripe-divider overflow-hidden ${className}`}
    >
      <motion.span
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: OMARA_EASE }}
      />
      <motion.span
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.12, ease: OMARA_EASE }}
      />
    </div>
  );
}
