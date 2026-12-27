# Environment Variables & Secrets Setup — N.M.G Engineering Solutions Pvt. Ltd.

This guide documents every environment variable defined in [`.env.example`](./.env.example) and how to configure them safely in **Vercel** and local development.

---

## Critical Security Rule

The following secrets provide privileged database, email, or Redis write access and **MUST NEVER** be prefixed with `NEXT_PUBLIC_`, committed to Git, or imported into any `"use client"` component:

- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `UPSTASH_REDIS_REST_TOKEN`

---

## Required & Optional Variables

| Variable | Scope | Visibility | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Prod, Preview, Dev | Public | Supabase project URL (`https://<ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Prod, Preview, Dev | Public | Supabase `anon` public API key (governed by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Prod, Preview, Dev | **Server-Only** | Supabase `service_role` key used strictly in `src/lib/supabase/admin.ts` |
| `RESEND_API_KEY` | Prod, Preview, Dev | **Server-Only** | Resend API key for enquiry email notifications |
| `RESEND_FROM_EMAIL` | Prod, Preview, Dev | Server-Only | Sender address (use `NMG Engineering <onboarding@resend.dev>` until `nmgsolutions.org.np` is verified) |
| `ENQUIRY_NOTIFY_EMAIL` | Prod, Preview, Dev | Server-Only | Optional recipient override (defaults to `nmgengineeringsolution@gmail.com`) |
| `NEXT_PUBLIC_APP_URL` | Prod (`https://nmgsolutions.org.np`), Preview (Vercel URL), Dev (`http://localhost:3000`) | Public | Canonical URL used in metadata, Open Graph, `sitemap.ts`, and `robots.ts` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Prod (Optional) | Public | GA4 Measurement ID (e.g., `G-XXXXXXXXXX`); disabled automatically while unset or set to placeholder |
| `UPSTASH_REDIS_REST_URL` | Prod, Preview (Optional) | Server-Only | Upstash Redis REST URL for distributed `/api/enquiries` rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Prod, Preview (Optional) | **Server-Only** | Upstash Redis REST token |
| `NEXT_PUBLIC_SENTRY_DSN` | Prod, Preview (Optional) | Public | Sentry DSN if `@sentry/nextjs` error monitoring is enabled |

---

## Adding Variables in the Vercel Dashboard

1. Open your project in the **Vercel Dashboard**.
2. Go to **Settings -> Environment Variables**.
3. Add each variable above and select the appropriate environments:
   - **Production**: Use your Production Supabase project, live `RESEND_API_KEY`, and `NEXT_PUBLIC_APP_URL=https://nmgsolutions.org.np`.
   - **Preview**: Use a staging/dev Supabase project (or separate branch) and your preview URL if applicable.
   - **Development**: Copy `.env.example` to `.env.local` locally (excluded by `.gitignore`) or pull via `vercel env pull .env.local`.
4. After adding or editing any variable, trigger a **Redeploy** so Next.js picks up updated build-time `NEXT_PUBLIC_*` values.
