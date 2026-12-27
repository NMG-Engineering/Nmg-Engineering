"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { cn } from "@/lib/utils";

interface HoverImageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scales only the inner image inside an overflow-hidden frame to prevent layout shift.
 */
export function HoverImage({ children, className }: HoverImageProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return <div className={cn("overflow-hidden", className)}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        className="size-full will-change-transform"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
