import { expect, test } from "@playwright/test";

test.describe("Phase 05 Enquiry API Rate Limiting & Validation", () => {
  test("POST /api/enquiries returns 200 for first 3 valid submissions and 429 on 4th", async ({
    request,
  }) => {
    const testIp = `203.0.113.${Math.floor(10 + Math.random() * 200)}`;
    const validBody = {
      full_name: "API Probe User",
      email: "probe@example.com",
      phone: "+977 9844377399",
      service_interest: "Solar System Installation",
      message: "Testing backend validation and rate limiting in Phase 05.",
    };

    for (let i = 0; i < 3; i++) {
      const res = await request.post("/api/enquiries", {
        headers: { "x-forwarded-for": testIp },
        data: validBody,
      });
      expect(res.status()).toBe(200);
      const json = await res.json();
      expect(json.ok).toBe(true);
    }

    const blocked = await request.post("/api/enquiries", {
      headers: { "x-forwarded-for": testIp },
      data: validBody,
    });
    expect(blocked.status()).toBe(429);
  });

  test("POST /api/enquiries rejects invalid payload with 400", async ({ request }) => {
    const testIp = `203.0.113.${Math.floor(10 + Math.random() * 200)}`;
    const bad = await request.post("/api/enquiries", {
      headers: { "x-forwarded-for": testIp },
      data: {
        full_name: "A",
        email: "invalid",
        phone: "123",
        message: "too short",
      },
    });
    expect(bad.status()).toBe(400);
  });
});
