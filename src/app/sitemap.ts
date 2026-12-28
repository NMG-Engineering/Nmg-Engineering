import { createClient } from "@supabase/supabase-js";
import type { MetadataRoute } from "next";
import { CONFIRMED_PROJECTS } from "@/lib/data/confirmed-projects";
import { CONFIRMED_SERVICES } from "@/lib/data/confirmed-services";
import { SITE_CONFIG } from "@/lib/seo/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/projects",
    "/products",
    "/resources",
    "/insights",
    "/contact",
    "/request-quotation",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const fallbackServices: MetadataRoute.Sitemap = CONFIRMED_SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const fallbackProjects: MetadataRoute.Sitemap = CONFIRMED_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return [...staticEntries, ...fallbackServices, ...fallbackProjects];
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [servicesRes, projectsRes, productsRes, postsRes] = await Promise.all([
      supabase
        .from("services")
        .select("slug, updated_at")
        .eq("is_active", true),
      supabase
        .from("projects")
        .select("slug, updated_at")
        .eq("is_active", true),
      supabase
        .from("products")
        .select("slug, updated_at")
        .eq("is_active", true),
      supabase
        .from("blog_posts")
        .select("slug, updated_at, published_at")
        .eq("status", "published"),
    ]);

    const serviceEntries: MetadataRoute.Sitemap = (
      Array.isArray(servicesRes.data) && servicesRes.data.length > 0
        ? servicesRes.data
        : CONFIRMED_SERVICES.map((s) => ({ slug: s.slug, updated_at: null }))
    ).map((row) => ({
      url: `${baseUrl}/services/${row.slug}`,
      lastModified: row.updated_at ? new Date(row.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.9,
    }));

    const projectEntries: MetadataRoute.Sitemap = (
      Array.isArray(projectsRes.data) && projectsRes.data.length > 0
        ? projectsRes.data
        : CONFIRMED_PROJECTS.map((p) => ({ slug: p.slug, updated_at: null }))
    ).map((row) => ({
      url: `${baseUrl}/projects/${row.slug}`,
      lastModified: row.updated_at ? new Date(row.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

    const productEntries: MetadataRoute.Sitemap = (productsRes.data ?? []).map((row) => ({
      url: `${baseUrl}/products/${row.slug}`,
      lastModified: row.updated_at ? new Date(row.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

    const blogEntries: MetadataRoute.Sitemap = (postsRes.data ?? []).map((row) => ({
      url: `${baseUrl}/insights/${row.slug}`,
      lastModified: row.updated_at
        ? new Date(row.updated_at)
        : row.published_at
          ? new Date(row.published_at)
          : now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [
      ...staticEntries,
      ...serviceEntries,
      ...projectEntries,
      ...productEntries,
      ...blogEntries,
    ];
  } catch {
    return staticEntries;
  }
}
