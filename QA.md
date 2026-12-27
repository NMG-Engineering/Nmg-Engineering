# N.M.G Engineering Solutions Pvt. Ltd. — QA Checklist (Phase 09)

## 1. Automated Regression Coverage
- **Unit & Security Audits (`npm test`):**
  - `tests/unit/smoke.test.ts` — authoritative constants & Zod schema validation.
  - `tests/unit/shell.test.tsx` — layout fallback & reduced-motion header/hero behavior.
  - `tests/unit/safe-image.test.tsx` — broken image `onError` accessible fallback.
  - `tests/unit/backend.test.ts` — rate limiting, Resend integration, client secret isolation.
  - `tests/unit/admin-security.test.ts` — static check confirming zero server secrets in client components.
  - `tests/unit/seo.test.ts` — Devanagari keywords, JSON-LD builders, sitemap, and robots rules.
  - `tests/unit/security-audit.test.ts` — RLS enablement across all 10 tables, `is_admin()` hardening, `/api/admin/upload` 401 guard, `/api/enquiries` payload limit.
- **Playwright E2E (`npx playwright test`):**
  - `tests/e2e/phase2-shell.spec.ts` — 360px overflow, `<Sheet>` focus trap & Escape, keyboard focus rings, reduced motion, `/design-tokens` `axe-core`.
  - `tests/e2e/phase3-public-pages.spec.ts` — dynamic service page, 404 handling, empty project/product skeletons, quotation validation & submission.
  - `tests/e2e/phase4-animation.spec.ts` — `prefers-reduced-motion: reduce`, hover overflow guard, zero scroll CLS.
  - `tests/e2e/phase5-backend.spec.ts` — 3/IP/hour rate limiting (`429`) and `400` validation.
  - `tests/e2e/phase6-admin.spec.ts` — unauthenticated `/admin/*` redirects & invalid login alert.
  - `tests/e2e/phase7-seo.spec.ts` — metadata, canonical, JSON-LD, `/sitemap.xml`, `/robots.txt`.
  - `tests/e2e/phase8-security.spec.ts` — `401` on `/api/admin/upload`, `400` on oversized payload, security headers & CSP.
  - `tests/e2e/phase9-regression.spec.ts` — full happy path, 404 home link, header/footer 200 links, `axe-core` multi-route audit, Skip Link, 360/375/768/1440px overflow, 44x44px mobile touch targets, broken image fallback, offline form error state, empty `/projects` & `/products` cards.

## 2. Accessibility Checklist (WCAG 2.2 AA)
- **Keyboard Navigation:** Verified `Tab`, `Shift+Tab`, `Enter`, and `Space` operate the Skip Link (`#main-content`), header navigation, mobile `<Sheet>` drawer, FAQ `<details>`, and quotation form.
- **Focus Management:** Radix `<Sheet>` and `<Dialog>` trap focus while open, close on `Escape`, and restore focus to the invoking trigger.
- **Skip Link:** `"Skip to main content"` (`href="#main-content"`) is the first `Tab` stop on every public page and becomes visible on `:focus`.
- **Form Labels:** Every input, select, and textarea on `/request-quotation` and `/admin/login` has a visible `<label>` (via shadcn `FormLabel`), while the honeypot input uses `aria-hidden="true"` and `tabIndex={-1}`.

## 3. Viewport & Browser Hardening
- Verified zero horizontal overflow at `360px`, `375px`, `768px`, and `1440px`.
- Replaced `min-h-screen` with `min-h-dvh` across public and admin layouts for iOS Safari dynamic viewport behavior.
- Enforced `>= 44x44px` interactive touch targets on mobile (`< md` / `< lg`).

## 4. Brand-Integrity & Testimonial Policy (Phase 13)
- Official NMG logo integrated (`public/images/logo/nmg-logo.png`, transparent variant, square favicon/manifest set, and navy Open Graph card).
- Publish real testimonials only with written client permission (Master Plan §11).
- Specific hard quantitative metrics (`stats.installations_count`, `stats.repeat_rate_pct`, `stats.districts_served`) and showcase projects (`project:kathmandu-50kw`, `project:sarlahi-pump`, `project:pokhara-offgrid`) remain gated behind `src/lib/content-verification.ts` (`PENDING_CLAIMS`) and `site_settings.company_stats.all_verified` until confirmed real in `/admin/settings`.
