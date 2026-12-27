import { describe, expect, it } from "vitest";
import { SITE_CONFIG } from "@/lib/seo/site";
import { enquirySchema } from "@/lib/validations/enquiry";

describe("Phase 01 Foundation Smoke Checks", () => {
  it("exposes authoritative NMG Engineering identity", () => {
    expect(SITE_CONFIG.legalName).toBe("NMG Engineering Solution Pvt. Ltd.");
    expect(SITE_CONFIG.shortName).toBe("NMG Engineering");
    expect(SITE_CONFIG.location).toBe("Lalbandi-07, Sarlahi, Nepal");
    expect(SITE_CONFIG.phone).toBe("+977 9844377399");
    expect(SITE_CONFIG.email).toBe("nmgengineeringsolution@gmail.com");
    expect(SITE_CONFIG.canonicalUrl).toBe("https://nmgsolutions.org.np");
  });

  it("validates enquiry payload with Zod", () => {
    const valid = enquirySchema.safeParse({
      full_name: "Test Client",
      email: "client@example.com",
      phone: "+977 9844377399",
      message: "Need solar installation quotation in Lalbandi.",
    });
    expect(valid.success).toBe(true);
  });
});
