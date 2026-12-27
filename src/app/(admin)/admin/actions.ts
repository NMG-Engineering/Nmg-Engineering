"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { verifyAdminAccess } from "@/lib/supabase/admin-queries";
import { signInWithEmail, signOut } from "@/lib/supabase/auth";
import {
  adminLoginSchema,
  projectSchema,
  resourceSchema,
  serviceUpdateSchema,
  siteSettingsSchema,
  updateEnquiryStatusSchema,
  type AdminLoginInput,
  type EnquiryStatus,
  type ProjectInput,
  type ResourceInput,
  type ServiceUpdateInput,
  type SiteSettingsInput,
} from "@/lib/validations/admin";

export async function loginAdminAction(values: AdminLoginInput) {
  const parsed = adminLoginSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Please enter a valid email and password." };
  }

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return {
      error: "Authentication service is not configured yet. Set Supabase env vars in .env.local.",
    };
  }

  const { user, error } = await signInWithEmail(
    parsed.data.email,
    parsed.data.password,
  );

  if (error || !user) {
    return { error: error || "Invalid login credentials." };
  }

  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const admin = createSupabaseAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || profile.role !== "admin") {
      await signOut();
      return { error: "Access denied. Admin privileges are required." };
    }
  }

  return { error: null };
}

export async function logoutAdminAction() {
  await signOut();
  redirect("/admin/login");
}

export async function updateEnquiryStatusAction(
  id: string,
  status: EnquiryStatus,
) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const parsed = updateEnquiryStatusSchema.safeParse({ id, status });
  if (!parsed.success) {
    return { error: "Invalid enquiry status payload." };
  }

  const { error } = await access.admin
    .from("enquiries")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);

  if (error) {
    return { error: error.message };
  }

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: "UPDATE_ENQUIRY_STATUS",
    table_name: "enquiries",
    record_id: parsed.data.id,
    new_data: { status: parsed.data.status },
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/enquiries");
  return { error: null };
}

export async function upsertProjectAction(values: ProjectInput) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error, id: null };
  }

  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || "Invalid project payload.",
      id: null,
    };
  }

  const {
    id,
    title,
    slug,
    location,
    completed_at,
    category,
    system_capacity,
    scope,
    outcome,
    is_active,
    is_verified,
    image_urls,
  } = parsed.data;

  const projectPayload = {
    title,
    slug,
    location: location || null,
    completed_at: completed_at || null,
    category: category || null,
    system_capacity: system_capacity || null,
    scope: scope || null,
    outcome: outcome || null,
    summary: scope || null,
    description: outcome || null,
    cover_image_url: image_urls[0] ?? null,
    is_active,
    is_verified,
  };

  let projectId = id;

  if (id) {
    const { error } = await access.admin
      .from("projects")
      .update(projectPayload)
      .eq("id", id);

    if (error) {
      return { error: error.message, id: null };
    }
  } else {
    const { data, error } = await access.admin
      .from("projects")
      .insert(projectPayload)
      .select("id")
      .single();

    if (error || !data) {
      return { error: error?.message || "Failed to create project.", id: null };
    }
    projectId = data.id;
  }

  if (projectId) {
    await access.admin.from("project_images").delete().eq("project_id", projectId);
    if (image_urls.length > 0) {
      await access.admin.from("project_images").insert(
        image_urls.map((image_url, idx) => ({
          project_id: projectId,
          image_url,
          alt_text: title,
          display_order: idx,
        })),
      );
    }

    await access.admin.from("audit_logs").insert({
      actor_id: access.user.id,
      action: id ? "UPDATE_PROJECT" : "CREATE_PROJECT",
      table_name: "projects",
      record_id: projectId,
      new_data: { title, slug, is_active },
    });
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/");

  return { error: null, id: projectId ?? null };
}

export async function deleteProjectAction(id: string) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const { error } = await access.admin.from("projects").delete().eq("id", id);
  if (error) {
    return { error: error.message };
  }

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: "DELETE_PROJECT",
    table_name: "projects",
    record_id: id,
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");
  return { error: null };
}

export async function updateServiceAction(values: ServiceUpdateInput) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const parsed = serviceUpdateSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid service input." };
  }

  let parsedFeatures: unknown;
  try {
    parsedFeatures = JSON.parse(parsed.data.features_json || "{}");
  } catch {
    return { error: "Features must be valid JSON." };
  }

  const { data: updated, error } = await access.admin
    .from("services")
    .update({
      title: parsed.data.title,
      short_description: parsed.data.short_description || null,
      description: parsed.data.description || null,
      features: parsedFeatures,
      is_active: parsed.data.is_active,
    })
    .eq("id", parsed.data.id)
    .select("slug")
    .single();

  if (error) {
    return { error: error.message };
  }

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: "UPDATE_SERVICE",
    table_name: "services",
    record_id: parsed.data.id,
    new_data: { title: parsed.data.title, is_active: parsed.data.is_active },
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/services");
  revalidatePath("/services");
  if (updated?.slug) {
    revalidatePath(`/services/${updated.slug}`);
  }
  revalidatePath("/");
  return { error: null };
}

export async function updateSiteSettingsAction(values: SiteSettingsInput) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const parsed = siteSettingsSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid settings input." };
  }

  const entries = [
    { key: "company_name", value: parsed.data.company_name },
    { key: "phone", value: parsed.data.phone },
    { key: "whatsapp", value: parsed.data.whatsapp },
    { key: "email", value: parsed.data.email },
    { key: "location", value: parsed.data.location },
    {
      key: "social_links",
      value: {
        facebook: parsed.data.facebook || "",
        instagram: parsed.data.instagram || "",
        linkedin: parsed.data.linkedin || "",
        youtube: parsed.data.youtube || "",
      },
    },
    {
      key: "company_stats",
      value: {
        years_experience: parsed.data.years_experience,
        installations_count: parsed.data.installations_count,
        repeat_rate_pct: parsed.data.repeat_rate_pct,
        districts_served: parsed.data.districts_served,
        testimonials_count: parsed.data.testimonials_count,
        service_areas_text: parsed.data.service_areas_text,
        all_verified: parsed.data.all_verified,
      },
    },
  ];

  const { error } = await access.admin.from("site_settings").upsert(
    entries.map((entry) => ({
      key: entry.key,
      value: entry.value,
      updated_by: access.user.id,
    })),
    { onConflict: "key" },
  );

  if (error) {
    return { error: error.message };
  }

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: "UPDATE_SITE_SETTINGS",
    table_name: "site_settings",
    new_data: parsed.data,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/request-quotation");
  return { error: null };
}

export async function upsertResourceAction(values: ResourceInput) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const parsed = resourceSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid resource input." };
  }

  const payload = {
    title: parsed.data.title,
    description: parsed.data.description || null,
    file_url: parsed.data.file_url,
    file_type: parsed.data.file_type || "PDF",
    file_size_bytes: parsed.data.file_size_bytes ?? null,
    is_active: parsed.data.is_active,
  };

  if (parsed.data.id) {
    const { error } = await access.admin
      .from("resources")
      .update(payload)
      .eq("id", parsed.data.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await access.admin.from("resources").insert(payload);
    if (error) return { error: error.message };
  }

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: parsed.data.id ? "UPDATE_RESOURCE" : "CREATE_RESOURCE",
    table_name: "resources",
    new_data: { title: payload.title, is_active: payload.is_active },
  });

  revalidatePath("/admin/resources");
  revalidatePath("/resources");
  return { error: null };
}

export async function deleteResourceAction(id: string) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return { error: access.error };
  }

  const { error } = await access.admin.from("resources").delete().eq("id", id);
  if (error) return { error: error.message };

  await access.admin.from("audit_logs").insert({
    actor_id: access.user.id,
    action: "DELETE_RESOURCE",
    table_name: "resources",
    record_id: id,
  });

  revalidatePath("/admin/resources");
  revalidatePath("/resources");
  return { error: null };
}
