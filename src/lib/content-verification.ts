/**
 * Brand-Integrity Verification Gate (Phase 13 / updated Phase 17).
 * The 10 official projects from the Company Profile PDF are now verified and removed
 * from PENDING_CLAIMS; remaining marketing count assertions stay gated until confirmed.
 */

export const PENDING_CLAIMS = [
  "stats.installations_count",
  "stats.repeat_rate_pct",
  "stats.districts_served",
] as const;

export type PendingClaimSlug = (typeof PENDING_CLAIMS)[number];

export interface VerificationOptions {
  /** Authoritative site_settings.company_stats.all_verified boolean */
  allVerified?: boolean;
  /** Row-level override for database-backed entities (e.g., projects.is_verified) */
  entityVerified?: boolean;
  /** True when the strict production gate is active */
  isProduction?: boolean;
}

/**
 * Returns true if running in a strict production build context
 * (Vercel production deploy or explicit NMG_STRICT_PRODUCTION=true).
 */
export function isStrictProductionGate(): boolean {
  return (
    process.env.VERCEL_ENV === "production" ||
    process.env.NMG_STRICT_PRODUCTION === "true"
  );
}

/**
 * Checks whether a claim or showcase slug is still unverified and awaiting
 * owner confirmation before public launch.
 */
export function isPending(
  slug: string,
  options: VerificationOptions = {},
): boolean {
  if (options.entityVerified === true) {
    return false;
  }

  if (options.allVerified === true) {
    return false;
  }

  if ((PENDING_CLAIMS as readonly string[]).includes(slug)) {
    return true;
  }

  // Explicitly tagged sample/unverified DB rows or showcase items remain pending.
  return options.entityVerified === false;
}

/**
 * Build-time / server-render assertion used to prevent unverified placeholder
 * claims from shipping silently to live production.
 */
export function assertProductionClaimsVerified(options: {
  allVerified?: boolean;
  pendingSlugs?: readonly string[];
  strictProduction?: boolean;
} = {}): void {
  const strict = options.strictProduction ?? isStrictProductionGate();
  if (!strict) {
    return;
  }

  if (options.allVerified === true) {
    return;
  }

  const remaining = (options.pendingSlugs ?? PENDING_CLAIMS).filter((slug) =>
    isPending(slug, { allVerified: options.allVerified }),
  );

  if (remaining.length > 0) {
    if (process.env.NMG_BOOTSTRAP_UNVERIFIED === "true") {
      console.warn(
        `[NMG BOOTSTRAP OVERRIDE] NMG_BOOTSTRAP_UNVERIFIED=true is set — allowing build with ${remaining.length} unverified marketing claims (${remaining.join(", ")}). Confirm real numbers in /admin/settings and remove NMG_BOOTSTRAP_UNVERIFIED before enforcing the production gate.`,
      );
      return;
    }

    throw new Error(
      `NMG: ${remaining.length} unverified marketing claims (${remaining.join(", ")}) — confirm in /admin/settings or edit content-verification.ts`,
    );
  }
}
