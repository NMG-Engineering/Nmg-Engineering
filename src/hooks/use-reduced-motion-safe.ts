"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const noopSubscribe = () => () => {};

function subscribeMediaQuery(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMediaSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Combines Motion's `useReducedMotion()` with `useSyncExternalStore` against
 * `(prefers-reduced-motion: reduce)` so SSR and client hydration never mismatch
 * and dynamic OS/emulated reduced-motion preferences always take effect.
 */
export function useReducedMotionSafe(): boolean {
  const motionPref = useReducedMotion();
  const mediaPref = React.useSyncExternalStore(
    subscribeMediaQuery,
    getMediaSnapshot,
    getServerSnapshot,
  );
  const hydrated = React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  if (!hydrated) return false;
  return Boolean(mediaPref || motionPref);
}
