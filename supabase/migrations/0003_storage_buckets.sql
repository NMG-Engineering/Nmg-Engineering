-- ============================================================================
-- N.M.G Engineering Solutions Pvt. Ltd. — Supabase Storage Buckets & RLS
-- Idempotent migration: safe to re-run in the Supabase SQL Editor.
-- Prerequisite: 0001_initial_schema.sql (defines public.profiles & public.is_admin())
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Create public image buckets with MIME & 5MB size limits
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'project-images',
    'project-images',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'product-images',
    'product-images',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']
  )
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- ----------------------------------------------------------------------------
-- 2. Database validation function for image extension (.jpg/.jpeg/.png/.webp)
--    and max size (5 MB = 5,242,880 bytes). Invoked inside storage RLS policies
--    so it works without requiring ownership of storage.objects triggers.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.validate_storage_image(
  object_name text,
  object_metadata jsonb
)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
  SELECT
    lower(coalesce(substring(object_name FROM '\.([^.]+)$'), '')) IN ('jpg', 'jpeg', 'png', 'webp')
    AND COALESCE((object_metadata->>'size')::bigint, 0) <= 5242880;
$$;

REVOKE ALL ON FUNCTION public.validate_storage_image(text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.validate_storage_image(text, jsonb) TO authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 3. Storage RLS policies on storage.objects
-- ----------------------------------------------------------------------------

-- Public SELECT on project-images & product-images
DROP POLICY IF EXISTS "nmg_storage_public_select" ON storage.objects;
CREATE POLICY "nmg_storage_public_select"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('project-images', 'product-images'));

-- Admin-only INSERT (role = 'admin' in public.profiles + extension/size guard)
DROP POLICY IF EXISTS "nmg_storage_admin_insert" ON storage.objects;
CREATE POLICY "nmg_storage_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('project-images', 'product-images')
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'admin'
    )
    AND public.validate_storage_image(name, metadata)
  );

-- Admin-only UPDATE
DROP POLICY IF EXISTS "nmg_storage_admin_update" ON storage.objects;
CREATE POLICY "nmg_storage_admin_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('project-images', 'product-images')
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'admin'
    )
  )
  WITH CHECK (
    bucket_id IN ('project-images', 'product-images')
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'admin'
    )
    AND public.validate_storage_image(name, metadata)
  );

-- Admin-only DELETE
DROP POLICY IF EXISTS "nmg_storage_admin_delete" ON storage.objects;
CREATE POLICY "nmg_storage_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('project-images', 'product-images')
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'admin'
    )
  );
