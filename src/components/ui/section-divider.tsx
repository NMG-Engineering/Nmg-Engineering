"use client";

import * as React from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Scroll-activated SVG solar-wave / sun-ray divider in solar-gold.
 * Uses IntersectionObserver + CSS stroke-dashoffset to avoid forced initial reflows.
 */
export function SectionDivider({ variant = "light", className }: SectionDividerProps) {
  const shouldReduceMotion = useReducedMotionSafe();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const isVisible = shouldReduceMotion || drawn;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-section-divider={shouldReduceMotion ? "static" : "motion"}
      className={cn(
        "relative w-full overflow-hidden",
        variant === "dark" ? "bg-dark-navy" : "bg-background",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-8"
        fill="none"
      >
        <path
          d="M0 18C240 32 480 4 720 18C960 32 1200 4 1440 18"
          stroke={variant === "dark" ? "rgba(255,255,255,0.12)" : "rgba(11,23,38,0.08)"}
          strokeWidth="1.5"
        />
        <path
          d="M0 18C240 32 480 4 720 18C960 32 1200 4 1440 18"
          stroke="#E8A832"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={isVisible ? 0 : 100}
          style={{
            transition: shouldReduceMotion
              ? "none"
              : "stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
    </div>
  );
}
