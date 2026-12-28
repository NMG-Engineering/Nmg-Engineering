# Launch Day Runbook — N.M.G Engineering Solutions Pvt. Ltd.

**Entity:** N.M.G Engineering Solutions Pvt. Ltd. (`NMG Engineering`)  
**Headquarters:** Lalbandi, Sarlahi, Nepal  
**Phone / WhatsApp:** `+977 9844377399`  
**Contact Email (Initial):** `nmgengineeringsolution@gmail.com` (migrate to `info@nmgsolutions.org.np` post-launch)  
**Primary Domain:** `https://nmgsolutions.org.np` (`nmgsolutions.com.np` configured for `301` redirect)  
**Hosting & Backend:** Vercel + Supabase (PostgreSQL / Auth / Storage) + Resend  

Execute these five stages in order on launch day.

---

## 1. Supabase Production Setup

1. **Create a Production Supabase Project:**
   - Sign in to Supabase, click **New Project**, choose the nearest region (e.g., `ap-south-1` Mumbai), and store the database password securely.
   - Copy **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`), **anon public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`), and **service_role secret key** (`SUPABASE_SERVICE_ROLE_KEY`).
2. **Run All 8 Idempotent Migrations in Order (SQL Editor):**
   1. `supabase/migrations/0001_initial_schema.sql` — creates all 10 tables, `public.is_admin()`, RLS policies, `updated_at` triggers, indexes, and seeds `site_settings` (including `company_stats` with `all_verified: false`).
   2. `supabase/migrations/0002_seed_services.sql` — seeds all 8 confirmed services.
   3. `supabase/migrations/0003_storage_buckets.sql` — creates `project-images` and `product-images` public buckets with admin-only write RLS and 5 MB image type validation.
   4. `supabase/migrations/0004_admin_schema_alignment.sql` — adds `projects.scope` / `projects.outcome` and enquiry status constraints.
   5. `supabase/migrations/0005_integrity_gate.sql` — adds `projects.is_verified` and backfills `company_stats` if upgrading an existing database.
   6. `supabase/migrations/0006_resources.sql` — creates `public.resources` table, RLS policies, and the `company-resources` PDF bucket.
   7. `supabase/migrations/0007_real_projects.sql` — syncs official legal name (`NMG Engineering Solution Pvt. Ltd.`) & address (`Lalbandi-07, Sarlahi, Nepal`), ensures Services 7 & 8, and inserts all 10 verified real projects.
   8. `supabase/migrations/0008_service_role_grants.sql` — ensures explicit `service_role` table, sequence, and function privileges across `public`.
3. **Create the Initial Admin User & Promote to `admin`:**
   - Open **Authentication -> Users -> Invite User** (or **Add User**) and create the owner's administrator account using the company email.
   - Copy the created user's UUID from **Authentication -> Users** and run in **SQL Editor**:
     ```sql
     INSERT INTO public.profiles (id, full_name, role)
     VALUES ('<PASTE-USER-UUID-HERE>', 'NMG Administrator', 'admin')
     ON CONFLICT (id) DO UPDATE SET role = 'admin', full_name = EXCLUDED.full_name;
     ```
4. **Verify RLS Policies & Storage Rules Are Active:**
   - Confirm RLS shows **Enabled** across all 10 tables in **Database -> Tables** and verify `project-images` / `product-images` exist in **Storage -> Buckets**.
   - Run the RLS matrix check locally against production credentials (delete the synthetic probe enquiry row afterward):
     ```powershell
     npm run test:rls
     ```
   - Confirm `anon SELECT enquiries` is blocked, `anon INSERT enquiries` (public columns only) succeeds, `anon SELECT services` returns active rows, and `anon UPLOAD project-images` is blocked.
5. **Confirm Headline Metrics Before Production Build (`all_verified`):**
   - Sign in at `/admin/login` (initially via preview/staging URL) -> open `/admin/settings`.
   - Review or edit `company_stats` (`years_experience`, `installations_count`, `repeat_rate_pct`, `districts_served`, `service_areas_text`), check **"I confirm these figures are real"**, and save (`all_verified: true`), and upload real verified projects in `/admin/projects`.
   - Without `all_verified: true`, strict production builds (`VERCEL_ENV=production`) intentionally halt with `NMG: 3 unverified marketing claims` so unconfirmed metrics cannot ship silently.

---

## First-deploy bootstrap

Because a brand-new Vercel production deployment has no live owner-confirmed `company_stats` in Supabase before the admin signs into `/admin/settings`, use the temporary bootstrap escape hatch **only for the first deploy**:

1. Set `NMG_BOOTSTRAP_UNVERIFIED=true` in Vercel Environment Variables for the **first** production deploy only (`assertProductionClaimsVerified()` will emit a loud `console.warn` listing pending claims and allow `next build` to finish).
2. After the first deploy succeeds, sign in to `/admin/login` -> `/admin/settings`, enter **real, owner-confirmed numbers**, and tick **"I confirm these figures are real"** (sets `all_verified = true` in production Supabase).
3. **Important honesty note:** the on-screen stat defaults (`500+`, `95%`, `77`) were NOT owner-confirmed. Before removing the bootstrap flag, the owner must either replace them with verified real figures in `/admin/settings` OR switch the UI copy to non-numeric wording (e.g., `"hundreds of clients"`, `"nationwide coverage"`). Do not silently ship invented numbers.
4. Once confirmed, **remove `NMG_BOOTSTRAP_UNVERIFIED`** from Vercel Environment Variables and trigger a redeploy so strict production gate enforcement is restored.

---

## 2. Vercel Deployment

1. **Import Repository:**
   - Log in to Vercel -> **Add New... -> Project** -> import your GitHub repository.
   - Set **Framework Preset** to `Next.js` (Root Directory: `nmg-web` if hosted alongside `foundry`, otherwise `.`).
   - Use [`vercel.json`](./vercel.json) (already committed for static CDN caching, security headers, and `.com.np` -> `.org.np` `301` redirects).
2. **Configure All Environment Variables ([`ENV_SETUP.md`](./ENV_SETUP.md)):**
   - Go to **Project -> Settings -> Environment Variables** and add every required variable for **Production** (and **Preview** where applicable):
     - Public: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_APP_URL=https://nmgsolutions.org.np`, optional `NEXT_PUBLIC_GA_MEASUREMENT_ID`, optional `NEXT_PUBLIC_SENTRY_DSN`.
     - Server-Only (**NEVER** prefix with `NEXT_PUBLIC_`): `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ENQUIRY_NOTIFY_EMAIL`, optional `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
3. **Deploy & Attach Custom Domains:**
   - Run the initial deployment and inspect `/api/health` (`{"ok":true,"service":"nmg-web","phase":"launch-ready"}`).
   - Open **Settings -> Domains** and add:
     - `nmgsolutions.org.np` (Primary Production Domain)
     - `www.nmgsolutions.org.np` (Redirect to apex `nmgsolutions.org.np`)
     - `nmgsolutions.com.np` & `www.nmgsolutions.com.np` (`301` redirect to `https://nmgsolutions.org.np`)

---

## 3. Resend Email Verification (`nmgsolutions.org.np`)

1. Sign in to **Resend** -> **Domains -> Add Domain** -> enter `nmgsolutions.org.np`.
2. Copy every DNS record generated by Resend for `nmgsolutions.org.np` and add them in your DNS manager:
   - **DKIM (`TXT`):** Record name `resend._domainkey` (or exact selector shown in Resend) -> paste the Resend public RSA key string (`p=...`).
   - **SPF (`TXT`):** Record on the Resend bounce subdomain (`send`) -> `v=spf1 include:amazonses.com ~all` (or exact value displayed in Resend).
   - **Bounce Handling (`MX`):** Priority `10` on the Resend bounce subdomain (`send`) -> exact `feedback-smtp.<region>.amazonses.com` host provided by Resend.
   - **DMARC (`TXT`):** Record on `_dmarc` -> `v=DMARC1; p=quarantine; rua=mailto:nmgengineeringsolution@gmail.com` (update `rua` once `info@nmgsolutions.org.np` is live).
3. Click **Verify DNS Records** in Resend once propagated, then update `RESEND_FROM_EMAIL` in Vercel to `"NMG Engineering <no-reply@nmgsolutions.org.np>"` and trigger a redeploy. *(Use `NMG Engineering <onboarding@resend.dev>` for staging tests prior to `.np` domain verification.)*

---

## 4. Domain DNS Cutover (`.np` / Mercantile Communications)

1. Log in to **Mercantile Communications (`register.com.np`)** DNS management portal for `nmgsolutions.org.np` (and `nmgsolutions.com.np` if pointing directly via Vercel redirects):
   - **Record 1 (`@` apex):** Type `A` | Name `@` | Value `76.76.21.21`
   - **Record 2 (`www` subdomain):** Type `CNAME` | Name `www` | Value `cname.vercel-dns.com`
2. Retain the Resend `TXT` and `MX` records created in Section 3 alongside the Vercel web records.
3. **Manual Registry Approval Notice:** `.np` domain additions and DNS updates through Mercantile Communications (`register.com.np`) require manual administrative review/approval by the registry and typically take **24–48 hours** to propagate globally. Once approved, confirm **Valid Configuration** and automatic TLS certificate issuance in Vercel -> **Settings -> Domains**.

---

## 5. Post-Launch Verification Checklist

- [ ] **Health & Security Headers:** Confirm `https://nmgsolutions.org.np/api/health` returns `{"ok":true,"service":"nmg-web","phase":"launch-ready"}` and headers include `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Content-Security-Policy`.
- [ ] **Submit Sitemap to Google Search Console:** Verify ownership of `https://nmgsolutions.org.np` (DNS `TXT` record recommended) and submit `https://nmgsolutions.org.np/sitemap.xml`. Confirm `/robots.txt` shows `Sitemap: https://nmgsolutions.org.np/sitemap.xml`.
- [ ] **Verify Google Business Profile:** Claim/verify the profile for **N.M.G Engineering Solutions Pvt. Ltd. — Lalbandi, Sarlahi, Nepal** with phone `+977 9844377399` and website `https://nmgsolutions.org.np`.
- [ ] **End-to-End Enquiry & Admin Audit:**
  1. Visit `https://nmgsolutions.org.np/request-quotation` and submit a real test enquiry.
  2. Confirm Resend **Logs** show `Delivered` to the notification inbox.
  3. Log in to `https://nmgsolutions.org.np/admin/login` -> navigate to `/admin/enquiries`, confirm the row appears, and test updating its status to `Contacted` / `Resolved`.
  4. Replace any placeholder copy in `/admin/services` and upload real project photography in `/admin/projects` (and ensure any published client quotes on the site have written client permission per Master Plan §11).
