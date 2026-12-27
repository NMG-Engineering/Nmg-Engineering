import { afterEach, describe, expect, it, vi } from "vitest";
import {
  assertProductionClaimsVerified,
  isPending,
  PENDING_CLAIMS,
} from "@/lib/content-verification";

describe("Phase 13 Brand-Integrity Verification Gate", () => {
  afterEach(() => {
    delete process.env.NMG_BOOTSTRAP_UNVERIFIED;
    vi.restoreAllMocks();
  });

  it("flags every pending claim as unverified while allVerified is false", () => {
    expect(PENDING_CLAIMS).toEqual([
      "stats.installations_count",
      "stats.repeat_rate_pct",
      "stats.districts_served",
    ]);

    for (const claim of PENDING_CLAIMS) {
      expect(isPending(claim, { allVerified: false })).toBe(true);
      expect(isPending(claim, { allVerified: true })).toBe(false);
    }

    expect(isPending("stats.years_experience", { allVerified: false })).toBe(false);
    expect(isPending("project:real-db-job", { entityVerified: true })).toBe(false);
  });

  it("throws a clear error on strict production builds while PENDING_CLAIMS is non-empty and unverified", () => {
    expect(() =>
      assertProductionClaimsVerified({
        strictProduction: true,
        allVerified: false,
      }),
    ).toThrow(/unverified marketing claims.*confirm in \/admin\/settings/i);

    expect(() =>
      assertProductionClaimsVerified({
        strictProduction: false,
        allVerified: false,
      }),
    ).not.toThrow();

    expect(() =>
      assertProductionClaimsVerified({
        strictProduction: true,
        allVerified: true,
      }),
    ).not.toThrow();

    expect(() =>
      assertProductionClaimsVerified({
        strictProduction: true,
        allVerified: false,
        pendingSlugs: [],
      }),
    ).not.toThrow();
  });

  it("warns and returns without throwing when NMG_BOOTSTRAP_UNVERIFIED=true", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    process.env.NMG_BOOTSTRAP_UNVERIFIED = "true";

    expect(() =>
      assertProductionClaimsVerified({
        strictProduction: true,
        allVerified: false,
      }),
    ).not.toThrow();

    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy.mock.calls[0]?.[0]).toContain("NMG_BOOTSTRAP_UNVERIFIED=true");
  });
});
