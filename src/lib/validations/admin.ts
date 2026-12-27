import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export const ENQUIRY_STATUSES = ["new", "contacted", "resolved", "spam"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const updateEnquiryStatusSchema = z.object({
  id: z.string().uuid("Invalid enquiry ID"),
  status: z.enum(ENQUIRY_STATUSES),
});

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2, "Title is required").max(160),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens"),
  location: z.string().trim().max(160).optional().or(z.literal("")),
  completed_at: z.string().trim().max(30).optional().or(z.literal("")),
  category: z.string().trim().max(120).optional().or(z.literal("")),
  system_capacity: z.string().trim().max(120).optional().or(z.literal("")),
  scope: z.string().trim().max(4000).optional().or(z.literal("")),
  outcome: z.string().trim().max(4000).optional().or(z.literal("")),
  is_active: z.boolean(),
  is_verified: z.boolean(),
  image_urls: z.array(z.string().url()).max(20),
});

export type ProjectInput = z.infer<typeof projectSchema>;

export const serviceUpdateSchema = z.object({
  id: z.string().uuid("Invalid service ID"),
  title: z.string().trim().min(2, "Title is required").max(160),
  short_description: z.string().trim().max(500).optional().or(z.literal("")),
  description: z.string().trim().max(5000).optional().or(z.literal("")),
  features_json: z.string().trim().max(20000),
  is_active: z.boolean(),
});

export type ServiceUpdateInput = z.infer<typeof serviceUpdateSchema>;

export const siteSettingsSchema = z.object({
  company_name: z.string().trim().min(2, "Company name is required").max(200),
  phone: z.string().trim().min(5, "Phone is required").max(40),
  whatsapp: z.string().trim().min(5, "WhatsApp is required").max(40),
  email: z.string().trim().email("Valid email is required").max(254),
  location: z.string().trim().min(2, "Address is required").max(200),
  facebook: z.string().trim().max(300).optional().or(z.literal("")),
  instagram: z.string().trim().max(300).optional().or(z.literal("")),
  linkedin: z.string().trim().max(300).optional().or(z.literal("")),
  youtube: z.string().trim().max(300).optional().or(z.literal("")),
  years_experience: z.number().int().min(0).max(200),
  installations_count: z.number().int().min(0).max(100000),
  repeat_rate_pct: z.number().int().min(0).max(100),
  districts_served: z.number().int().min(0).max(77),
  testimonials_count: z.number().int().min(0).max(10000),
  service_areas_text: z.string().trim().min(2, "Service area text is required").max(160),
  all_verified: z.boolean(),
});

export type SiteSettingsInput = z.infer<typeof siteSettingsSchema>;

export const resourceSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2, "Title is required").max(160),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  file_url: z.string().trim().url("Valid uploaded PDF URL is required"),
  file_type: z.string().trim().min(2).max(20),
  file_size_bytes: z.number().int().min(0).optional(),
  is_active: z.boolean(),
});

export type ResourceInput = z.infer<typeof resourceSchema>;
