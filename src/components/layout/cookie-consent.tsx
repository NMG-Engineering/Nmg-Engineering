"use client";

import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getConsentServerSnapshot,
  getConsentSnapshot,
  setConsentPreference,
  subscribeConsent,
} from "@/lib/consent";

const emptySubscribe = () => () => {};

/**
 * Minimal, WCAG-compliant cookie consent notice for Google Analytics (GA4).
 * Uses useSyncExternalStore over localStorage so there are zero SSR mismatches
 * or synchronous effect setState calls.
 */
export function CookieConsent() {
  const consent = React.useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );
  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!hydrated || consent !== "unset") {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      data-cookie-banner="visible"
      className="fixed right-3 bottom-3 left-3 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border border-white/20 bg-navy p-4 text-white shadow-2xl sm:flex-row sm:items-center sm:justify-between md:bottom-5 md:left-5 md:right-auto"
    >
      <div className="flex items-start gap-2.5 text-xs text-dark-navy-muted sm:items-center">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-solar-gold sm:mt-0" aria-hidden="true" />
        <p className="max-w-[50ch] leading-relaxed">
          We use essential cookies and optional GA4 analytics only with your consent to
          improve site experience.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setConsentPreference("declined")}
          className="min-h-11 min-w-11 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
        >
          Decline
        </Button>
        <Button
          type="button"
          size="sm"
          variant="default"
          onClick={() => setConsentPreference("accepted")}
          className="min-h-11 min-w-11"
        >
          Accept
        </Button>
      </div>
    </div>
  );
}
