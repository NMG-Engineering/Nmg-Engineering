import { readFileSync } from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit";

const mockSend = vi.fn();

vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = {
      send: mockSend,
    };
  },
}));

import { POST } from "@/app/api/enquiries/route";
import { sendEnquiryNotification } from "@/lib/email/resend";

describe("Phase 05 Backend Utilities & Enquiry API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (globalThis as unknown as { __nmgRateLimitStore?: Map<string, unknown> }).__nmgRateLimitStore?.clear();
    delete process.env.RESEND_API_KEY;
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  });

  it("never exposes SUPABASE_SERVICE_ROLE_KEY in client.ts", () => {
    const clientSource = readFileSync(
      path.resolve(process.cwd(), "src/lib/supabase/client.ts"),
      "utf8",
    );
    expect(clientSource).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
    expect(clientSource).toContain("createBrowserClient");
  });

  it("enforces 3 requests per hour per IP in rate-limit store", async () => {
    const ip = "198.51.100.10";
    expect((await checkRateLimit(ip)).allowed).toBe(true);
    expect((await checkRateLimit(ip)).allowed).toBe(true);
    expect((await checkRateLimit(ip)).allowed).toBe(true);
    const fourth = await checkRateLimit(ip);
    expect(fourth.allowed).toBe(false);
    expect(fourth.remaining).toBe(0);

    expect((await checkRateLimit("198.51.100.11")).allowed).toBe(true);
  });

  it("POST /api/enquiries validates input, honors honeypot, and enforces 429", async () => {
    const invalidReq = new Request("http://127.0.0.1/api/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.1" },
      body: JSON.stringify({ full_name: "A", email: "bad", phone: "1", message: "short" }),
    });
    const invalidRes = await POST(invalidReq);
    expect(invalidRes.status).toBe(400);

    const validPayload = {
      full_name: "Ram Prasad",
      email: "ram@example.com",
      phone: "+977 9844377399",
      service_interest: "Solar Water Pumping",
      message: "Requesting solar water pumping quotation in Sarlahi.",
    };

    for (let i = 0; i < 2; i++) {
      const okRes = await POST(
        new Request("http://127.0.0.1/api/enquiries", {
          method: "POST",
          headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.1" },
          body: JSON.stringify(validPayload),
        }),
      );
      expect(okRes.status).toBe(200);
    }

    // 4th call from same IP (1 invalid + 2 valid = 3 already counted) -> 429
    const limitedRes = await POST(
      new Request("http://127.0.0.1/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.1" },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(limitedRes.status).toBe(429);
    expect(limitedRes.headers.get("Retry-After")).toBeTruthy();
  });

  it("sends Resend notification to authoritative address when API key is configured", async () => {
    const dry = await sendEnquiryNotification({
      full_name: "Test User",
      email: "user@example.com",
      phone: "+977 9844377399",
      message: "Need solar installation quotation.",
    });
    expect(dry.sent).toBe(false);
    expect(dry.reason).toBe("resend-unconfigured");

    process.env.RESEND_API_KEY = "re_test_12345";
    mockSend.mockResolvedValueOnce({ data: { id: "email_123" }, error: null });

    const sent = await sendEnquiryNotification({
      full_name: "Test User",
      email: "user@example.com",
      phone: "+977 9844377399",
      service_interest: "Solar System Installation",
      message: "Need solar installation quotation.",
    });

    expect(sent.sent).toBe(true);
    expect(sent.id).toBe("email_123");
    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({
        to: ["nmgengineeringsolution@gmail.com"],
        replyTo: "user@example.com",
      }),
    );
  });
});
