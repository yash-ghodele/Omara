"use client";

import { motion } from "motion/react";
import { MOTION_TIMINGS, OMARA_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface DrapeRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Signature Omara curtain-parting clip-path reveal from the centre outwards (900 ms).
 * Falls back to immediate render when `prefers-reduced-motion` is enabled.
 */
export function DrapeReveal({
  children,
  className,
  immediate = false,
}: DrapeRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration: MOTION_TIMINGS.drapeDuration,
    ease: OMARA_EASE,
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
        animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
      whileInView={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
