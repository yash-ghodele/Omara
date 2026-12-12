"use client";

import { motion } from "motion/react";
import { MOTION_TIMINGS, OMARA_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: MOTION_TIMINGS.revealOffsetY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: MOTION_TIMINGS.revealDuration,
        ease: OMARA_EASE,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
