"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotionSafe();

  React.useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") {
      return;
    }

    let cancelled = false;
    let cleanupLenis: (() => void) | null = null;

    // Defer Lenis + GSAP ScrollTrigger initialization until after first paint / LCP
    const timer = window.setTimeout(async () => {
      try {
        const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
          await Promise.all([
            import("lenis"),
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({
          autoRaf: true,
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        lenis.on("scroll", ScrollTrigger.update);
        cleanupLenis = () => lenis.destroy();
      } catch {
        // Fallback silently to native scrolling if dynamic import fails
      }
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupLenis?.();
    };
  }, [shouldReduceMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
