-- ============================================================================
-- N.M.G Engineering Solutions Pvt. Ltd. — Phase 06 Admin Schema Alignment
-- Idempotent migration: safe to re-run in the Supabase SQL Editor.
-- Aligns public.projects (scope, outcome) and public.enquiries status values
-- ('new', 'contacted', 'resolved', 'spam') with the Admin Dashboard UI.
-- ============================================================================

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS scope text,
  ADD COLUMN IF NOT EXISTS outcome text;

ALTER TABLE public.enquiries
  DROP CONSTRAINT IF EXISTS enquiries_status_check;

ALTER TABLE public.enquiries
  ADD CONSTRAINT enquiries_status_check
  CHECK (status IN ('new', 'contacted', 'resolved', 'spam', 'qualified', 'closed', 'archived'));
