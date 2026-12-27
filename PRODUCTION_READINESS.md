# Production Readiness Report — N.M.G Engineering Solutions Pvt. Ltd. (`nmg-web`)

**Project:** NMG Engineering Web Platform (`nmg-web`)  
**Legal Entity:** N.M.G Engineering Solutions Pvt. Ltd.  
**Location:** Lalbandi, Sarlahi, Nepal  
**Contact:** `+977 9844377399` | `nmgengineeringsolution@gmail.com` (migrating to `info@nmgsolutions.org.np` post-launch)  
**Canonical Domain:** `https://nmgsolutions.org.np` (`nmgsolutions.com.np` configured for 301 redirect)  
**Stack:** Next.js 16.5.3 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Motion, Supabase (Postgres + Auth + Storage), React Hook Form + Zod, Resend.

---

## 1. Executive Summary

All eleven implementation and verification phases for `nmg-web` are complete and ready for Vercel and Supabase production handover. The public marketing website, dynamic service catalog, validated quotation intake, Resend notification pipeline, admin CMS dashboard, technical SEO foundation, security hardening, accessibility compliance, and Vercel deployment configuration have been verified through unit tests, static analysis, security audits, production builds, and Playwright end-to-end tests.

---

## 2. Completed Features

- **Public Website & Design System:**
  - Tailwind v4 CSS-first token system (`src/app/globals.css`) implementing the Navy (`#0B1726`), Green (`#16865B` primary CTA), Magenta (`#C81E7A` accent), Light Grey (`#F4F6F8`), and White (`#FFFFFF`) brand palette, paired with `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` via `next/font`.
  - Complete 13-section homepage architecture: Header -> Hero -> Service Highlights -> About NMG -> Core Services -> Why Choose NMG -> Featured Projects -> Working Process -> Products/Equipment -> Testimonials -> FAQs -> Contact CTA -> Footer.
  - Dynamic detail routes for all 6 confirmed launch services (`/services/[slug]`):
    1. `solar-panel-supply` — Solar Panel Supply & Delivery
    2. `solar-system-installation` — Solar System Installation
    3. `solar-system-maintenance` — Solar System Maintenance & Servicing
    4. `electrical-installation` — Electrical Installation
    5. `electrical-maintenance` — Electrical Maintenance
    6. `solar-water-pumping` — Solar Water Pumping
  - Empty-state-safe catalog pages (`/projects`, `/projects/[slug]`, `/products`, `/products/[slug]`, `/insights`) plus `/about`, `/contact`, `/privacy`, and `/terms`.
  - Accessible, reduced-motion-safe interactions (`useReducedMotionSafe()` + `<MotionConfig reducedMotion="user">`) and broken-image fallback (`SafeImage`).
- **Enquiry Intake & Backend Integration:**
  - Validated quotation form on `/request-quotation` (`React Hook Form` + `Zod` + CSS-hidden honeypot) submitting to `POST /api/enquiries`.
  - Server-side Zod validation, 32 KB payload limit, IP rate limiting (3 requests/hour via Upstash Redis or in-memory fallback), Supabase insert, and Resend HTML/text notification delivery.
- **Protected Admin CMS (`/admin/*`):**
  - Session authentication (`/admin/login`) backed by `src/proxy.ts` and `verifyAdminAccess()` (`public.profiles.role = 'admin'`).
  - Dashboard KPIs & recent enquiries (`/admin/dashboard`), full enquiry workflow status management (`/admin/enquiries`), project CRUD with validated image uploads to `project-images` (`/admin/projects`), service editing (`/admin/services`), and site settings management (`/admin/settings`).
- **Technical SEO & Analytics Readiness:**
  - Route-specific metadata, canonical URLs, dynamic `/sitemap.xml` (excluding `/design-tokens` and `/admin/*`), `/robots.txt`, and JSON-LD (`Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`).
  - Safe GA4 placeholder (`src/components/analytics/analytics.tsx`) and Sentry configuration stubs (`sentry.client.config.ts`, `sentry.server.config.ts`, `src/instrumentation.ts`).

---

## 3. Performance Metrics

Verified on the production build (`npm run build && npx next start`, Lighthouse audit completed in Phase 09):

| Category | Homepage (`/`) Score | Target |
|---|---|---|
| **Performance** | **99** | >= 90 |
| **Accessibility** | **100** | >= 95 |
| **Best Practices** | **100** | >= 95 |
| **SEO** | **100** | >= 95 |

---

## 4. Security Summary

- **Row Level Security (RLS):** Enabled across all 10 tables in `supabase/migrations/0001_initial_schema.sql` and storage buckets in `0003_storage_buckets.sql`, with hardened `SECURITY DEFINER` `public.is_admin()` (`SET search_path = public, auth`). Anonymous `SELECT` on `enquiries` is blocked; anonymous `INSERT` is restricted to public columns.
- **Security Headers & CSP:** Configured in `next.config.ts` and mirrored in `vercel.json` (`Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Content-Security-Policy` blocking framing and `unsafe-eval`).
- **Rate Limiting & Payload Bounds:** `POST /api/enquiries` enforces a 32 KB request cap, schema validation, honeypot filtering, and 3-per-IP-per-hour rate limiting (`429`). `/api/admin/upload` requires an authenticated admin session (`401` otherwise).
- **Secret Isolation:** Verified zero client-bundle imports of `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, or `UPSTASH_REDIS_REST_TOKEN`; `.env*` files remain excluded in `.gitignore`.
- **Internal Route Guard:** `/design-tokens` is excluded from `sitemap.xml`, disallowed in `robots.txt`, marked `noindex, nofollow`, and returns `404` when `VERCEL_ENV=production`.

---

## 5. Deployment Instructions

Follow the step-by-step runbooks in the project root before cutting traffic over:

1. Review environment variables and secret rules in [`ENV_SETUP.md`](./ENV_SETUP.md).
2. Follow [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md) for:
   - Connecting the repository to Vercel and applying [`vercel.json`](./vercel.json).
   - Running Supabase migrations `0001`–`0004` in exact order, creating the initial admin user, and running `npm run test:rls`.
   - Configuring Resend (`@resend.dev` for staging tests, then DKIM/SPF/DMARC once `.np` DNS is active).
   - Configuring Mercantile Communications (`register.com.np`) DNS records (`A` `@ -> 76.76.21.21`, `CNAME` `www -> cname.vercel-dns.com`).

---

## 6. Post-Launch Client Checklist

- [x] Official NMG logo integrated (`public/images/logo/nmg-logo.png` + transparent variant, favicon set, and Open Graph image).
- [ ] Replace `/images/hero-placeholder.png` and service placeholder media with real NMG Engineering project and team photography.
- [ ] Update all `[PLACEHOLDER: ...]` text in `public.services` via `/admin/services` with finalized brands, capacities, warranties, and SLAs.
- [ ] Confirm brand palette policy with management (specifically whether optional tertiary Solar Gold `#E8A832` should remain retired or be retained alongside Navy, Green, Magenta, and White).
- [ ] Publish initial completed projects via `/admin/projects` and verified client testimonials in `testimonials`.
- [ ] Migrate enquiry notifications from `nmgengineeringsolution@gmail.com` to `info@nmgsolutions.org.np` once `nmgsolutions.org.np` is approved on `register.com.np`.
- [ ] Verify and claim the **Google Business Profile** for **N.M.G Engineering Solutions Pvt. Ltd., Lalbandi, Sarlahi** and verify domain ownership in Google Search Console.
- [ ] Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel once GA4 tracking is ready to go live.

---

## 7. Known Limitations & Future Enhancements

- **Live Supabase / Resend Execution in CI:** Automated E2E tests in this workspace ran without `.env.local` live database/email credentials (the admin valid-login spec skips automatically unless `TEST_ADMIN_EMAIL` / `TEST_ADMIN_PASSWORD` are supplied). Run `npm run test:rls` and a live quotation test immediately after connecting production Supabase + Resend keys.
- **Rich-Text Blog Rendering (`dompurify`):** `/insights` (`blog_posts`) is currently a skeleton route. If a rich-text/HTML blog editor is enabled later, integrate `isomorphic-dompurify` sanitization before rendering any stored HTML.
- **Nepali (Devanagari) Localization:** Nepali SEO keywords (`सोलार प्यानल जडान`, `सोलार पम्प`, `सोलार मर्मत सेवा`) are wired into site metadata, while a full bilingual English/Nepali UI toggle is reserved for a future enhancement.
- **Optional Capabilities & Errors:** "Electrical equipment supply" and "Design & consultancy" remain excluded from launch services pending management sign-off; Sentry instrumentation stubs are ready for `@sentry/nextjs` installation if full error telemetry is desired.
