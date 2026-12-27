import { SITE_CONFIG } from "@/lib/seo/site";
import { DEFAULT_COMPANY_STATS } from "./queries";
import { createSupabaseAdminClient } from "./admin";
import { getAuthenticatedUser } from "./auth";

export interface AdminEnquiryRow {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company: string | null;
  location: string | null;
  service_interest: string | null;
  message: string;
  status: string;
  created_at: string;
}

export interface AdminProjectRow {
  id: string;
  slug: string;
  title: string;
  location: string | null;
  completed_at: string | null;
  category: string | null;
  system_capacity: string | null;
  scope: string | null;
  outcome: string | null;
  cover_image_url: string | null;
  is_active: boolean;
  is_verified?: boolean;
  created_at: string;
  images: Array<{ id: string; image_url: string }>;
}

export interface AdminServiceRow {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  features: unknown;
  display_order: number;
  is_active: boolean;
}

export interface AdminResourceRow {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  file_type: string;
  file_size_bytes: number | null;
  is_active: boolean;
  created_at: string;
}

export interface AdminSettingsFormValues {
  company_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  years_experience: number;
  installations_count: number;
  repeat_rate_pct: number;
  districts_served: number;
  testimonials_count: number;
  service_areas_text: string;
  all_verified: boolean;
}

/**
 * Verifies authenticated Supabase session + admin role in public.profiles.
 * Server-only helper.
 */
export async function verifyAdminAccess() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return { authorized: false as const, user: null, error: "Not authenticated" };
  }

  let user: Awaited<ReturnType<typeof getAuthenticatedUser>>["user"] = null;
  let error: string | null = null;
  try {
    const authRes = await getAuthenticatedUser();
    user = authRes.user;
    error = authRes.error;
  } catch {
    return { authorized: false as const, user: null, error: "Not authenticated" };
  }

  if (error || !user) {
    return { authorized: false as const, user: null, error: "Not authenticated" };
  }

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return {
      authorized: false as const,
      user: null,
      error: "Supabase service role is not configured",
    };
  }

  const admin = createSupabaseAdminClient();
  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("id, role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile || profile.role !== "admin") {
    return {
      authorized: false as const,
      user: null,
      error: "Admin privileges required",
    };
  }

  return { authorized: true as const, user, admin };
}

export async function getAdminDashboardSummary() {
  const admin = createSupabaseAdminClient();

  const [
    totalEnquiriesRes,
    unreadEnquiriesRes,
    activeProjectsRes,
    activeServicesRes,
    recentEnquiriesRes,
  ] = await Promise.all([
    admin.from("enquiries").select("id", { count: "exact", head: true }),
    admin
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    admin
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    admin
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    admin
      .from("enquiries")
      .select("id, full_name, email, phone, service_interest, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return {
    counts: {
      totalEnquiries: totalEnquiriesRes.count ?? 0,
      unreadEnquiries: unreadEnquiriesRes.count ?? 0,
      activeProjects: activeProjectsRes.count ?? 0,
      activeServices: activeServicesRes.count ?? 0,
    },
    recentEnquiries: (recentEnquiriesRes.data ?? []) as AdminEnquiryRow[],
  };
}

export async function getAdminEnquiries(): Promise<AdminEnquiryRow[]> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("enquiries")
    .select(
      "id, full_name, email, phone, company, location, service_interest, message, status, created_at",
    )
    .order("created_at", { ascending: false });

  return (data ?? []) as AdminEnquiryRow[];
}

export async function getAdminProjects(): Promise<AdminProjectRow[]> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("projects")
    .select(
      "id, slug, title, location, completed_at, category, system_capacity, scope, outcome, cover_image_url, is_active, is_verified, created_at",
    )
    .order("created_at", { ascending: false });

  return ((data ?? []) as Omit<AdminProjectRow, "images">[]).map((p) => ({
    ...p,
    images: [],
  }));
}

export async function getAdminProjectById(id: string): Promise<AdminProjectRow | null> {
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("projects")
    .select(
      "id, slug, title, location, completed_at, category, system_capacity, scope, outcome, cover_image_url, is_active, is_verified, created_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;

  const { data: images } = await admin
    .from("project_images")
    .select("id, image_url")
    .eq("project_id", data.id)
    .order("display_order", { ascending: true });

  return {
    ...(data as Omit<AdminProjectRow, "images">),
    images: (images ?? []) as Array<{ id: string; image_url: string }>,
  };
}

export async function getAdminServices(): Promise<AdminServiceRow[]> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("services")
    .select("id, slug, title, short_description, description, features, display_order, is_active")
    .order("display_order", { ascending: true });

  return (data ?? []) as AdminServiceRow[];
}

export async function getAdminSiteSettings(): Promise<AdminSettingsFormValues> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin.from("site_settings").select("key, value");

  const map = new Map<string, unknown>(
    (data ?? []).map((row) => [String(row.key), row.value]),
  );

  const str = (k: string, fallback: string) => {
    const v = map.get(k);
    return typeof v === "string" && v.trim() ? v : fallback;
  };

  const socialRaw = map.get("social_links");
  const social =
    socialRaw && typeof socialRaw === "object" && !Array.isArray(socialRaw)
      ? (socialRaw as Record<string, unknown>)
      : {};

  const rawStats = map.get("company_stats");
  const stats =
    rawStats && typeof rawStats === "object" && !Array.isArray(rawStats)
      ? (rawStats as Record<string, unknown>)
      : {};
  const statNum = (k: keyof typeof DEFAULT_COMPANY_STATS, fallback: number) =>
    typeof stats[k] === "number" && Number.isFinite(stats[k])
      ? (stats[k] as number)
      : fallback;

  return {
    company_name: str("company_name", SITE_CONFIG.legalName),
    phone: str("phone", SITE_CONFIG.phone),
    whatsapp: str("whatsapp", SITE_CONFIG.whatsapp),
    email: str("email", SITE_CONFIG.email),
    location: str("location", SITE_CONFIG.location),
    facebook: typeof social.facebook === "string" ? social.facebook : "",
    instagram: typeof social.instagram === "string" ? social.instagram : "",
    linkedin: typeof social.linkedin === "string" ? social.linkedin : "",
    youtube: typeof social.youtube === "string" ? social.youtube : "",
    years_experience: statNum("years_experience", DEFAULT_COMPANY_STATS.years_experience),
    installations_count: statNum("installations_count", DEFAULT_COMPANY_STATS.installations_count),
    repeat_rate_pct: statNum("repeat_rate_pct", DEFAULT_COMPANY_STATS.repeat_rate_pct),
    districts_served: statNum("districts_served", DEFAULT_COMPANY_STATS.districts_served),
    testimonials_count: statNum("testimonials_count", DEFAULT_COMPANY_STATS.testimonials_count),
    service_areas_text:
      typeof stats.service_areas_text === "string" && stats.service_areas_text.trim()
        ? stats.service_areas_text
        : DEFAULT_COMPANY_STATS.service_areas_text,
    all_verified:
      typeof stats.all_verified === "boolean"
        ? stats.all_verified
        : DEFAULT_COMPANY_STATS.all_verified,
  };
}

export async function getAdminResources(): Promise<AdminResourceRow[]> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("resources")
    .select("id, title, description, file_url, file_type, file_size_bytes, is_active, created_at")
    .order("created_at", { ascending: false });

  return (data ?? []) as AdminResourceRow[];
}
