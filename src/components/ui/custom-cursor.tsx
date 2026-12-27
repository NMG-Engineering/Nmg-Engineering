"use client";

import * as React from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

function subscribePointerQuery(callback: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerServerSnapshot() {
  return false;
}

/**
 * Subtle desktop-only circular pointer reticle lazy-loaded with GSAP after mount.
 * Completely inactive on coarse/touch pointers and under prefers-reduced-motion.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotionSafe();
  const finePointer = React.useSyncExternalStore(
    subscribePointerQuery,
    getPointerSnapshot,
    getPointerServerSnapshot,
  );
  const enabled = !shouldReduceMotion && finePointer;
  const cursorRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let teardown: (() => void) | null = null;

    const timer = window.setTimeout(async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !cursorRef.current) return;

      const el = cursorRef.current;
      const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        el.style.opacity = "1";
        xTo(e.clientX);
        yTo(e.clientY);
      };

      const onOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const isInteractive = Boolean(target?.closest("a, button, [role='button'], summary"));
        gsap.to(el, {
          scale: isInteractive ? 1.85 : 1,
          borderColor: isInteractive ? "#16865B" : "rgba(232, 168, 50, 0.7)",
          duration: 0.2,
          ease: "power2.out",
        });
      };

      const onLeave = () => {
        el.style.opacity = "0";
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseover", onOver, { passive: true });
      document.addEventListener("mouseleave", onLeave);

      teardown = () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseover", onOver);
        document.removeEventListener("mouseleave", onLeave);
      };
    }, 1400);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      teardown?.();
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-solar-gold/70 bg-solar-gold/5 opacity-0 transition-opacity duration-200 lg:block"
    />
  );
}
