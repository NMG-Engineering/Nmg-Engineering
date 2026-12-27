"use client";

export type ConsentState = "unset" | "accepted" | "declined";

const CONSENT_STORAGE_KEY = "nmg_ga_consent";
const CONSENT_EVENT_NAME = "nmg-consent-change";

export function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CONSENT_EVENT_NAME, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CONSENT_EVENT_NAME, handler);
  };
}

export function getConsentSnapshot(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
  } catch {
    return "unset";
  }
  return "unset";
}

export function getConsentServerSnapshot(): ConsentState {
  return "unset";
}

export function setConsentPreference(value: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(new Event(CONSENT_EVENT_NAME));
  } catch {
    // Ignore storage errors in restricted private browsing modes
  }
}
