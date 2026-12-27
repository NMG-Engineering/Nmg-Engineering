import { expect, test } from "@playwright/test";

test.describe("Phase 07 Technical SEO Verification", () => {
  test("/services/solar-panel-supply exposes unique title, description, canonical, and valid JSON-LD", async ({
    page,
  }) => {
    await page.goto("/services/solar-panel-supply");

    await expect(page).toHaveTitle("Solar Panel Supply & Delivery | NMG Engineering");

    const metaDesc = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(metaDesc).toBeTruthy();

    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toBe(
      "https://nmgsolutions.org.np/services/solar-panel-supply",
    );

    const jsonLdScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(jsonLdScripts.length).toBeGreaterThanOrEqual(2);

    const parsed = jsonLdScripts.flatMap((raw) => {
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [data];
    });

    const types = parsed.map((item) => item["@type"]).flat();
    expect(types).toContain("Organization");
    expect(types).toContain("Electrician");
    expect(types).toContain("Service");
    expect(types).toContain("BreadcrumbList");
  });

  test("sitemap.xml and robots.txt match SEO specifications", async ({
    request,
  }) => {
    const smRes = await request.get("/sitemap.xml");
    expect(smRes.status()).toBe(200);
    const smXml = await smRes.text();
    expect(smXml).toContain("https://nmgsolutions.org.np/services/solar-panel-supply");
    expect(smXml).toContain("https://nmgsolutions.org.np/request-quotation");

    const rbRes = await request.get("/robots.txt");
    expect(rbRes.status()).toBe(200);
    const rbTxt = await rbRes.text();
    expect(rbTxt).toContain("Disallow: /admin/");
    expect(rbTxt).toContain("Disallow: /api/");
    expect(rbTxt).toContain("Disallow: /design-tokens/");
    expect(rbTxt).toContain("Sitemap: https://nmgsolutions.org.np/sitemap.xml");
  });
});
