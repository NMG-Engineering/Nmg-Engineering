import { createClient } from "@supabase/supabase-js";
import { CONFIRMED_PROJECTS } from "@/lib/data/confirmed-projects";
import {
  CONFIRMED_SERVICES,
  type ServiceDetail,
  type ServiceSpecification,
} from "@/lib/data/confirmed-services";
import { SITE_CONFIG } from "@/lib/seo/site";

export interface CompanyStats {
  years_experience: number;
  installations_count: number;
  repeat_rate_pct: number;
  districts_served: number;
  testimonials_count: number;
  service_areas_text: string;
  all_verified: boolean;
}

export interface SiteSettingsData {
  companyName: string;
  shortName: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  companyStats: CompanyStats;
}

export interface ServiceSummary {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  icon: string | null;
  display_order: number;
}

export interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  description: string | null;
  client_name: string | null;
  location: string | null;
  system_capacity: string | null;
  category: string | null;
  completed_at: string | null;
  cover_image_url: string | null;
  images: Array<{
    id: string;
    image_url: string;
    caption: string | null;
    alt_text: string | null;
  }>;
}

export interface ProductDetail {
  id: string;
  slug: string;
  name: string;
  sku: string | null;
  category: string | null;
  brand: string | null;
  summary: string | null;
  specifications: Record<string, unknown>;
  image_url: string | null;
  datasheet_url: string | null;
}

export interface PublicHomeData {
  settings: SiteSettingsData;
  services: ServiceSummary[];
  source: "supabase" | "fallback";
}

export const DEFAULT_COMPANY_STATS: CompanyStats = {
  years_experience: 5,
  installations_count: 500,
  repeat_rate_pct: 95,
  districts_served: 77,
  testimonials_count: 0,
  service_areas_text: "From Kathmandu to the deepest Terai",
  all_verified: false,
};

const DEFAULT_SETTINGS: SiteSettingsData = {
  companyName: SITE_CONFIG.legalName,
  shortName: SITE_CONFIG.shortName,
  phone: SITE_CONFIG.phone,
  whatsapp: SITE_CONFIG.whatsapp,
  email: SITE_CONFIG.email,
  location: SITE_CONFIG.location,
  socialLinks: {},
  companyStats: DEFAULT_COMPANY_STATS,
};

function getPublicAnonClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  // Cookie-less anon client so public pages stay cacheable and RLS-enforced.
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function parseSettingString(val: unknown, fallback: string): string {
  return typeof val === "string" && val.trim().length > 0 ? val.trim() : fallback;
}

function parseCompanyStats(val: unknown): CompanyStats {
  if (!val || typeof val !== "object" || Array.isArray(val)) {
    return DEFAULT_COMPANY_STATS;
  }
  const obj = val as Record<string, unknown>;
  const num = (k: keyof CompanyStats, fallback: number) =>
    typeof obj[k] === "number" && Number.isFinite(obj[k]) ? (obj[k] as number) : fallback;

  return {
    years_experience: num("years_experience", DEFAULT_COMPANY_STATS.years_experience),
    installations_count: num("installations_count", DEFAULT_COMPANY_STATS.installations_count),
    repeat_rate_pct: num("repeat_rate_pct", DEFAULT_COMPANY_STATS.repeat_rate_pct),
    districts_served: num("districts_served", DEFAULT_COMPANY_STATS.districts_served),
    testimonials_count: num("testimonials_count", DEFAULT_COMPANY_STATS.testimonials_count),
    service_areas_text: parseSettingString(
      obj.service_areas_text,
      DEFAULT_COMPANY_STATS.service_areas_text,
    ),
    all_verified:
      typeof obj.all_verified === "boolean"
        ? obj.all_verified
        : DEFAULT_COMPANY_STATS.all_verified,
  };
}

function normalizeServiceRow(row: Record<string, unknown>): ServiceDetail {
  const rawFeatures = row.features;
  let scope_of_work: string[] = [];
  let technical_specifications: ServiceSpecification[] = [];

  if (Array.isArray(rawFeatures)) {
    scope_of_work = rawFeatures.filter((item): item is string => typeof item === "string");
  } else if (rawFeatures && typeof rawFeatures === "object") {
    const obj = rawFeatures as Record<string, unknown>;
    if (Array.isArray(obj.scope_of_work)) {
      scope_of_work = obj.scope_of_work.filter(
        (item): item is string => typeof item === "string",
      );
    }
    if (Array.isArray(obj.technical_specifications)) {
      technical_specifications = obj.technical_specifications.filter(
        (item): item is ServiceSpecification =>
          Boolean(
            item &&
              typeof item === "object" &&
              typeof (item as ServiceSpecification).parameter === "string" &&
              typeof (item as ServiceSpecification).specification === "string",
          ),
      );
    }
  }

  const slug = String(row.slug ?? "");
  const fallback = CONFIRMED_SERVICES.find((s) => s.slug === slug);

  return {
    id: String(row.id ?? slug),
    slug,
    title: String(row.title ?? fallback?.title ?? ""),
    short_description:
      typeof row.short_description === "string"
        ? row.short_description
        : fallback?.short_description ?? "",
    description:
      typeof row.description === "string"
        ? row.description
        : fallback?.description ?? "",
    icon_name:
      typeof row.icon_name === "string" && row.icon_name
        ? row.icon_name
        : typeof row.icon === "string" && row.icon
          ? row.icon
          : fallback?.icon_name ?? "Sun",
    image_url:
      typeof row.image_url === "string" && row.image_url
        ? row.image_url
        : fallback?.image_url ?? "/images/hero-placeholder.png",
    scope_of_work:
      scope_of_work.length > 0 ? scope_of_work : fallback?.scope_of_work ?? [],
    technical_specifications:
      technical_specifications.length > 0
        ? technical_specifications
        : fallback?.technical_specifications ?? [],
    display_order:
      typeof row.display_order === "number"
        ? row.display_order
        : fallback?.display_order ?? 0,
  };
}

export async function getPublicHomeData(): Promise<PublicHomeData> {
  const supabase = getPublicAnonClient();

  if (!supabase) {
    return {
      settings: DEFAULT_SETTINGS,
      services: [],
      source: "fallback",
    };
  }

  try {
    const [settingsRes, servicesRes] = await Promise.all([
      supabase.from("site_settings").select("key, value"),
      supabase
        .from("services")
        .select("id, slug, title, short_description, icon, display_order")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
    ]);

    const map = new Map<string, unknown>(
      (settingsRes.data ?? []).map((row) => [String(row.key), row.value]),
    );

    const rawSocial = map.get("social_links");
    const socialLinks =
      rawSocial && typeof rawSocial === "object" && !Array.isArray(rawSocial)
        ? (rawSocial as SiteSettingsData["socialLinks"])
        : {};

    const settings: SiteSettingsData = {
      companyName: parseSettingString(map.get("company_name"), DEFAULT_SETTINGS.companyName),
      shortName: parseSettingString(map.get("brand_short_name"), DEFAULT_SETTINGS.shortName),
      phone: parseSettingString(map.get("phone"), DEFAULT_SETTINGS.phone),
      whatsapp: parseSettingString(map.get("whatsapp"), DEFAULT_SETTINGS.whatsapp),
      email: parseSettingString(map.get("email"), DEFAULT_SETTINGS.email),
      location: parseSettingString(map.get("location"), DEFAULT_SETTINGS.location),
      socialLinks,
      companyStats: parseCompanyStats(map.get("company_stats")),
    };

    const services: ServiceSummary[] = Array.isArray(servicesRes.data)
      ? servicesRes.data
      : [];

    return {
      settings,
      services,
      source: "supabase",
    };
  } catch {
    return {
      settings: DEFAULT_SETTINGS,
      services: [],
      source: "fallback",
    };
  }
}

export async function getActiveServices(): Promise<ServiceDetail[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) {
    return CONFIRMED_SERVICES;
  }

  try {
    const { data, error } = await supabase
      .from("services")
      .select(
        "id, slug, title, short_description, description, icon, icon_name, image_url, features, display_order",
      )
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !Array.isArray(data)) {
      return [];
    }

    return data.map((row) => normalizeServiceRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  const supabase = getPublicAnonClient();
  if (!supabase) {
    return CONFIRMED_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("services")
      .select(
        "id, slug, title, short_description, description, icon, icon_name, image_url, features, display_order",
      )
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return normalizeServiceRow(data as Record<string, unknown>);
  } catch {
    return null;
  }
}

function toProjectDetailFromConfirmed(
  item: (typeof CONFIRMED_PROJECTS)[number],
): ProjectDetail {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    summary: item.scope,
    description: item.description,
    client_name: item.client_name,
    location: item.location,
    system_capacity: item.system_capacity,
    category: item.category,
    completed_at: null,
    cover_image_url: item.cover_image_url,
    images: [],
  };
}

export async function getActiveProjects(): Promise<ProjectDetail[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) {
    return CONFIRMED_PROJECTS.map(toProjectDetailFromConfirmed);
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, slug, title, summary, description, client_name, location, system_capacity, category, completed_at, cover_image_url",
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !Array.isArray(data) || data.length === 0) {
      return CONFIRMED_PROJECTS.map(toProjectDetailFromConfirmed);
    }
    return data.map((row) => ({ ...row, images: [] }));
  } catch {
    return CONFIRMED_PROJECTS.map(toProjectDetailFromConfirmed);
  }
}

export async function getActiveProducts(): Promise<ProductDetail[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, slug, name, sku, category, brand, summary, specifications, image_url, datasheet_url",
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      ...row,
      specifications:
        row.specifications && typeof row.specifications === "object"
          ? (row.specifications as Record<string, unknown>)
          : {},
    }));
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  const supabase = getPublicAnonClient();
  if (!supabase) {
    const fallback = CONFIRMED_PROJECTS.find((p) => p.slug === slug);
    return fallback ? toProjectDetailFromConfirmed(fallback) : null;
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, slug, title, summary, description, client_name, location, system_capacity, category, completed_at, cover_image_url",
      )
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) {
      const fallback = CONFIRMED_PROJECTS.find((p) => p.slug === slug);
      return fallback ? toProjectDetailFromConfirmed(fallback) : null;
    }

    const { data: images } = await supabase
      .from("project_images")
      .select("id, image_url, caption, alt_text, display_order")
      .eq("project_id", data.id)
      .order("display_order", { ascending: true });

    return {
      ...data,
      images: Array.isArray(images) ? images : [],
    };
  } catch {
    return null;
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const supabase = getPublicAnonClient();
  if (!supabase) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, slug, name, sku, category, brand, summary, specifications, image_url, datasheet_url",
      )
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return {
      ...data,
      specifications:
        data.specifications && typeof data.specifications === "object"
          ? (data.specifications as Record<string, unknown>)
          : {},
    };
  } catch {
    return null;
  }
}

export interface VerifiedProjectCard {
  id: string;
  slug: string;
  title: string;
  location: string | null;
  system_capacity: string | null;
  scope: string | null;
  cover_image_url: string | null;
  is_verified: boolean;
}

export interface ApprovedTestimonialCard {
  id: string;
  author_name: string;
  company: string | null;
  location: string | null;
  quote: string;
  is_verified: boolean;
}

export async function getVerifiedHomeProjects(): Promise<VerifiedProjectCard[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) return CONFIRMED_PROJECTS;

  try {
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, slug, title, location, system_capacity, scope, summary, cover_image_url, is_verified",
      )
      .eq("is_active", true)
      .eq("is_verified", true)
      .order("created_at", { ascending: false })
      .limit(6);

    if (error || !Array.isArray(data) || data.length === 0) {
      return CONFIRMED_PROJECTS;
    }
    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: String(row.title),
      location: typeof row.location === "string" ? row.location : null,
      system_capacity:
        typeof row.system_capacity === "string" ? row.system_capacity : null,
      scope:
        typeof row.scope === "string" && row.scope
          ? row.scope
          : typeof row.summary === "string"
            ? row.summary
            : null,
      cover_image_url:
        typeof row.cover_image_url === "string" ? row.cover_image_url : null,
      is_verified: Boolean(row.is_verified),
    }));
  } catch {
    return CONFIRMED_PROJECTS;
  }
}

export async function getApprovedHomeTestimonials(): Promise<ApprovedTestimonialCard[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("id, author_name, company, location, quote")
      .eq("is_approved", true)
      .order("created_at", { ascending: false })
      .limit(6);

    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      id: String(row.id),
      author_name: String(row.author_name),
      company: typeof row.company === "string" ? row.company : null,
      location: typeof row.location === "string" ? row.location : null,
      quote: String(row.quote),
      is_verified: true,
    }));
  } catch {
    return [];
  }
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  file_type: string;
  file_size_bytes: number | null;
  created_at: string;
}

export async function getActiveResources(): Promise<ResourceItem[]> {
  const supabase = getPublicAnonClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("resources")
      .select("id, title, description, file_url, file_type, file_size_bytes, created_at")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      id: String(row.id),
      title: String(row.title),
      description: typeof row.description === "string" ? row.description : null,
      file_url: String(row.file_url),
      file_type: typeof row.file_type === "string" ? row.file_type : "PDF",
      file_size_bytes:
        typeof row.file_size_bytes === "number" ? row.file_size_bytes : null,
      created_at: String(row.created_at),
    }));
  } catch {
    return [];
  }
}
