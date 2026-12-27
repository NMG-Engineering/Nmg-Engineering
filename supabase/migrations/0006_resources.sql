-- ============================================================================
-- N.M.G Engineering Solutions Pvt. Ltd. — Phase 14 Resources & PDF Downloads
-- Idempotent migration: creates public.resources table, RLS policies,
-- and company-resources public PDF storage bucket (10 MB limit, .pdf only).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  file_url text NOT NULL,
  file_type text NOT NULL DEFAULT 'PDF',
  file_size_bytes bigint,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_resources_active
  ON public.resources (is_active, created_at DESC);

DROP TRIGGER IF EXISTS trg_resources_updated_at ON public.resources;
CREATE TRIGGER trg_resources_updated_at
  BEFORE UPDATE ON public.resources
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.resources FROM anon;
GRANT SELECT ON public.resources TO anon;
GRANT ALL ON public.resources TO authenticated;

DROP POLICY IF EXISTS "resources_public_select" ON public.resources;
CREATE POLICY "resources_public_select"
  ON public.resources
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

DROP POLICY IF EXISTS "resources_admin_all" ON public.resources;
CREATE POLICY "resources_admin_all"
  ON public.resources
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Storage bucket for Company Profile, AMC Brochures, Safety Certs (PDF only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'company-resources',
  'company-resources',
  true,
  10485760,
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE OR REPLACE FUNCTION public.validate_storage_pdf(
  object_name text,
  object_metadata jsonb
)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
  SELECT
    lower(coalesce(substring(object_name FROM '\.([^.]+)$'), '')) = 'pdf'
    AND COALESCE((object_metadata->>'size')::bigint, 0) <= 10485760;
$$;

REVOKE ALL ON FUNCTION public.validate_storage_pdf(text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.validate_storage_pdf(text, jsonb) TO authenticated, service_role;

DROP POLICY IF EXISTS "nmg_resources_storage_public_select" ON storage.objects;
CREATE POLICY "nmg_resources_storage_public_select"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'company-resources');

DROP POLICY IF EXISTS "nmg_resources_storage_admin_insert" ON storage.objects;
CREATE POLICY "nmg_resources_storage_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'company-resources'
    AND EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
    AND public.validate_storage_pdf(name, metadata)
  );

DROP POLICY IF EXISTS "nmg_resources_storage_admin_delete" ON storage.objects;
CREATE POLICY "nmg_resources_storage_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'company-resources'
    AND EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );
