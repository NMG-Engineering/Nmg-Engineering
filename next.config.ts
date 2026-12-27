import { createClient } from "@supabase/supabase-js";
import type { NextConfig } from "next";
import {
  assertProductionClaimsVerified,
  isStrictProductionGate,
} from "./src/lib/content-verification";

function resolveSupabaseHost(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

const supabaseHost = resolveSupabaseHost();
const supabaseOrigin = supabaseHost ? `https://${supabaseHost}` : "";
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const hasRealGa = Boolean(gaId && gaId !== "G-XXXXXXXXXX");

/**
 * Production-hardened Content Security Policy (OWASP ASVS baseline).
 * Trade-off notes:
 * - 'unsafe-inline' in script-src is retained for Next.js App Router static
 *   hydration inline scripts (without forcing every static page to dynamic SSR);
 *   'unsafe-eval' is strictly disallowed.
 * - 'unsafe-inline' in style-src is retained for Motion inline transforms,
 *   Radix UI positioning, and swatch previews.
 * - upgrade-insecure-requests is enabled on Vercel deployments so local HTTP
 *   test servers (http://127.0.0.1:3106) continue operating cleanly.
 */
const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  `img-src 'self' data: blob: https://*.supabase.co${supabaseOrigin ? ` ${supabaseOrigin}` : ""}${hasRealGa ? " https://www.google-analytics.com" : ""}`,
  "font-src 'self' data:",
  `connect-src 'self' https://*.supabase.co${supabaseOrigin ? ` ${supabaseOrigin}` : ""}${hasRealGa ? " https://www.google-analytics.com https://analytics.google.com" : ""}`,
  `script-src 'self' 'unsafe-inline'${hasRealGa ? " https://www.googletagmanager.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  ...(process.env.VERCEL === "1" ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: cspDirectives,
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      ...(supabaseHost
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

async function checkStrictProductionClaims() {
  if (!isStrictProductionGate()) {
    return;
  }

  let allVerified = false;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "company_stats")
        .maybeSingle();
      if (
        data?.value &&
        typeof data.value === "object" &&
        !Array.isArray(data.value) &&
        (data.value as Record<string, unknown>).all_verified === true
      ) {
        allVerified = true;
      }
    } catch {
      allVerified = false;
    }
  }

  assertProductionClaimsVerified({ allVerified });
}

export default async function createNextConfig(): Promise<NextConfig> {
  await checkStrictProductionClaims();
  return nextConfig;
}
