"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

/**
 * GSAP fade + vertical slide page transition triggered only on client route changes.
 * Zero GSAP bundle load on initial SSR paint (keeps LCP & TBT minimal) and static
 * under prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotionSafe();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isFirstMount = React.useRef(true);

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled || !containerRef.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" },
        );
      }, containerRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <div data-page-transition="static">{children}</div>;
  }

  return (
    <div ref={containerRef} data-page-transition="motion">
      {children}
    </div>
  );
}
