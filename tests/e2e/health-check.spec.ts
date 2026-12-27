import { expect, test } from "@playwright/test";

test.describe("Launch Health & Canonical Endpoints", () => {
  test("GET /api/health returns exact launch-ready JSON contract", async ({
    request,
  }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual({
      ok: true,
      service: "nmg-web",
      phase: "launch-ready",
    });
  });

  test("robots.txt and sitemap.xml point to canonical domain https://nmgsolutions.org.np", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("https://nmgsolutions.org.np/sitemap.xml");
    expect(robotsTxt).not.toContain("localhost");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("https://nmgsolutions.org.np");
    expect(sitemapXml).not.toContain("localhost");
  });
});
