"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { cn } from "@/lib/utils";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  viewportMargin?: string;
  immediate?: boolean;
}

/**
 * Scroll-triggered entrance wrapper using GPU-composited opacity + translateY.
 * Renders a static <div> with no motion wrapper when reduced motion is preferred.
 */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  viewportMargin = "-100px",
  immediate = false,
}: RevealOnScrollProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div data-reveal="static" className={cn(className)}>
        {children}
      </div>
    );
  }

  if (immediate) {
    return (
      <motion.div
        data-reveal="motion"
        initial={{ opacity: 1, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.35,
          delay,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-reveal="motion"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
