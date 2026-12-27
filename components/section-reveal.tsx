"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  /** Play immediately on mount (above-the-fold hero elements) instead of waiting for viewport intersection. */
  immediate?: boolean;
  /** Optional delay in seconds for non-uniform hero wave choreography. */
  delay?: number;
  /** Vertical travel distance in pixels (kept subtle, default 10px). */
  y?: number;
};

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function SectionReveal({
  children,
  className,
  immediate = false,
  delay = 0,
  y = 10,
}: SectionRevealProps) {
  if (immediate) {
    return (
      <m.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: EASE_OUT, delay }}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.44, ease: EASE_OUT, delay }}
    >
      {children}
    </m.div>
  );
}
