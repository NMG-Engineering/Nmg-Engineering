"use client";

import * as React from "react";
import Script from "next/script";
import {
  getConsentServerSnapshot,
  getConsentSnapshot,
  subscribeConsent,
} from "@/lib/consent";

const PLACEHOLDER_GA_ID = "G-XXXXXXXXXX";

/**
 * Google Analytics 4 loader gated behind:
 *  1) production NODE_ENV
 *  2) a real non-placeholder NEXT_PUBLIC_GA_MEASUREMENT_ID
 *  3) explicit user consent stored in localStorage ('nmg_ga_consent' === 'accepted')
 */
export function Analytics() {
  const consent = React.useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || PLACEHOLDER_GA_ID;

  if (!measurementId || measurementId === PLACEHOLDER_GA_ID) {
    return null;
  }

  if (consent !== "accepted") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="nmg-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(measurementId)}, { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
