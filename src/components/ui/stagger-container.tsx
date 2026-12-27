"use client";

import * as React from "react";
import { motion, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { cn } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerContainer({ children, className }: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div data-stagger="static" className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-stagger="motion"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div data-stagger-item="static" className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-stagger-item="motion"
      variants={itemVariants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
