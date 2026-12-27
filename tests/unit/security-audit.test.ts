import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/supabase/admin-queries", () => ({
  verifyAdminAccess: vi.fn(async () => ({
    authorized: false as const,
    user: null,
    error: "Not authenticated",
  })),
}));

import { POST as postEnquiries } from "@/app/api/enquiries/route";
import {
  DELETE as deleteUpload,
  GET as getUpload,
  POST as postUpload,
} from "@/app/api/admin/upload/route";

function walkSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walkSourceFiles(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

describe("Phase 08 Security & OWASP ASVS Audit", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { __nmgRateLimitStore?: Map<string, unknown> }
    ).__nmgRateLimitStore?.clear();
  });

  it("enables RLS on every table in 0001_initial_schema.sql and secures is_admin()", () => {
    const sql = readFileSync(
      path.resolve(process.cwd(), "supabase/migrations/0001_initial_schema.sql"),
      "utf8",
    );

    const tables = [
      "profiles",
      "services",
      "projects",
      "project_images",
      "products",
      "enquiries",
      "testimonials",
      "blog_posts",
      "site_settings",
      "audit_logs",
    ];

    for (const table of tables) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS public.${table}`);
      expect(sql).toContain(`ALTER TABLE public.${table} ENABLE ROW LEVEL SECURITY;`);
    }

    expect(sql).toMatch(/CREATE OR REPLACE FUNCTION public\.is_admin\(\)/);
    expect(sql).toContain("SECURITY DEFINER");
    expect(sql).toContain("SET search_path = public, pg_temp");
  });

  it("enforces admin-only storage policies and extension/size checks in 0003_storage_buckets.sql", () => {
    const storageSql = readFileSync(
      path.resolve(process.cwd(), "supabase/migrations/0003_storage_buckets.sql"),
      "utf8",
    );
    expect(storageSql).toContain("public.validate_storage_image");
    expect(storageSql).toContain("SET search_path = public, pg_temp");
    expect(storageSql).toContain("p.role = 'admin'");
    expect(storageSql).toContain("5242880");
  });

  it("strictly rejects unauthenticated requests to /api/admin/upload (GET, POST, DELETE)", async () => {
    const getRes = await getUpload();
    expect(getRes.status).toBe(401);

    const postRes = await postUpload(
      new Request("http://127.0.0.1/api/admin/upload", { method: "POST" }),
    );
    expect(postRes.status).toBe(401);

    const delRes = await deleteUpload(
      new Request("http://127.0.0.1/api/admin/upload", { method: "DELETE" }),
    );
    expect(delRes.status).toBe(401);
  });

  it("rejects oversized /api/enquiries payloads and enforces 3/hour IP rate limit", async () => {
    const oversizedMsg = "x".repeat(2500);
    const zodOversizedRes = await postEnquiries(
      new Request("http://127.0.0.1/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.77" },
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "+977 9844377399",
          message: oversizedMsg,
        }),
      }),
    );
    expect(zodOversizedRes.status).toBe(400);

    const hugeRawRes = await postEnquiries(
      new Request("http://127.0.0.1/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.77" },
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "+977 9844377399",
          message: "a".repeat(35000),
        }),
      }),
    );
    expect(hugeRawRes.status).toBe(400);

    const validRes = await postEnquiries(
      new Request("http://127.0.0.1/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.77" },
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "+977 9844377399",
          message: "Valid solar enquiry message text.",
        }),
      }),
    );
    expect(validRes.status).toBe(200);

    // 4th request from same IP -> 429
    const fourthRes = await postEnquiries(
      new Request("http://127.0.0.1/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.77" },
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "+977 9844377399",
          message: "Valid solar enquiry message text.",
        }),
      }),
    );
    expect(fourthRes.status).toBe(429);
  });

  it("never exposes server secrets in client components or public/, and .gitignore blocks .env*", () => {
    const srcFiles = walkSourceFiles(path.resolve(process.cwd(), "src"));
    const publicFiles = walkSourceFiles(path.resolve(process.cwd(), "public"));

    for (const file of publicFiles) {
      const content = readFileSync(file, "utf8");
      expect(content).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
      expect(content).not.toContain("RESEND_API_KEY");
      expect(content).not.toContain("UPSTASH_REDIS_REST_TOKEN");
    }

    for (const file of srcFiles) {
      const content = readFileSync(file, "utf8");
      const trimmed = content.trimStart();
      const isClient = trimmed.startsWith('"use client"') || trimmed.startsWith("'use client'");
      if (isClient) {
        expect(content).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
        expect(content).not.toContain("RESEND_API_KEY");
        expect(content).not.toContain("UPSTASH_REDIS_REST_TOKEN");
      }
      if (content.includes("dangerouslySetInnerHTML")) {
        expect(file).toMatch(/json-ld\.tsx$/);
      }
    }

    const gitignore = readFileSync(path.resolve(process.cwd(), ".gitignore"), "utf8");
    expect(gitignore).toContain(".env*");
    expect(gitignore).toContain("!.env.example");

    const formSource = readFileSync(
      path.resolve(process.cwd(), "src/components/forms/quotation-form.tsx"),
      "utf8",
    );
    expect(formSource).toContain('aria-hidden="true"');
    expect(formSource).toContain("tabIndex={-1}");
  });
});
