"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { NmgLogo } from "./nmg-logo";

/**
 * Branded preloader displaying the official NMG Engineering logo on a white plate
 * over navy with a restrained fade + scale-in entrance (Motion, reduced-motion safe).
 */
export function Preloader() {
  const shouldReduceMotion = useReducedMotionSafe();
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => setDone(true), 850);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || done) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      data-preloader="motion"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="pointer-events-none fixed top-20 left-1/2 z-50 flex -translate-x-1/2 items-center justify-center rounded-2xl border border-solar-gold/40 bg-navy/95 p-3 shadow-2xl"
    >
      <NmgLogo variant="plate" height={42} priority />
    </motion.div>
  );
}
