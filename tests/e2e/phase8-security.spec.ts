import { expect, test } from "@playwright/test";

test.describe("Phase 08 Security Hardening & CSP", () => {
  test("GET /api/admin/upload without auth cookies returns 401 Unauthorized", async ({
    request,
  }) => {
    const res = await request.get("/api/admin/upload");
    expect(res.status()).toBe(401);
  });

  test("POST /api/enquiries exceeding Zod limits returns 400 Bad Request", async ({
    request,
  }) => {
    const testIp = `203.0.113.${Math.floor(10 + Math.random() * 200)}`;
    const res = await request.post("/api/enquiries", {
      headers: { "x-forwarded-for": testIp },
      data: {
        full_name: "Oversized Payload Probe",
        email: "probe@example.com",
        phone: "+977 9844377399",
        message: "x".repeat(2500),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("public responses include all required security headers and zero CSP errors", async ({
    page,
  }) => {
    const cspErrors: string[] = [];
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        msg.text().toLowerCase().includes("content security policy")
      ) {
        cspErrors.push(msg.text());
      }
    });

    const response = await page.goto("/");
    expect(response).not.toBeNull();
    const headers = response!.headers();

    expect(headers["strict-transport-security"]).toBe(
      "max-age=63072000; includeSubDomains; preload",
    );
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toBe(
      "camera=(), microphone=(), geolocation=(), payment=()",
    );
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("object-src 'none'");

    await page.goto("/services/solar-panel-supply");
    expect(cspErrors).toEqual([]);
  });
});
