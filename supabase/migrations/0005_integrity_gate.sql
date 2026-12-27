-- ============================================================================
-- N.M.G Engineering Solutions Pvt. Ltd. — Phase 13 Brand Integrity Gate
-- Idempotent migration: adds company_stats seed row to public.site_settings
-- and verification flag (is_verified) on public.projects.
-- ============================================================================

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS is_verified boolean NOT NULL DEFAULT false;

INSERT INTO public.site_settings (key, value, description)
VALUES (
  'company_stats',
  '{"years_experience": 5, "installations_count": 500, "repeat_rate_pct": 95, "districts_served": 77, "testimonials_count": 0, "service_areas_text": "From Kathmandu to the deepest Terai", "all_verified": false}'::jsonb,
  'Admin-editable headline statistics and owner verification flag'
)
ON CONFLICT (key) DO NOTHING;
