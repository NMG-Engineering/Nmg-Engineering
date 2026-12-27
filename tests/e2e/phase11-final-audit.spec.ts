import { expect, test } from "@playwright/test";

const CONFIRMED_SERVICE_SLUGS = [
  {
    slug: "solar-panel-supply",
    title: "Solar Panel Supply & Delivery",
  },
  {
    slug: "solar-system-installation",
    title: "Solar System Installation",
  },
  {
    slug: "solar-system-maintenance",
    title: "Solar System Maintenance & Servicing",
  },
  {
    slug: "electrical-installation",
    title: "Electrical Installation",
  },
  {
    slug: "electrical-maintenance",
    title: "Electrical Maintenance",
  },
  {
    slug: "solar-water-pumping",
    title: "Solar Water Pumping",
  },
] as const;

test.describe("Phase 11 Final Production-Readiness Audit", () => {
  test("homepage contains all 13 sections in exact vertical order", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const orderResult = await page.evaluate(() => {
      const elements = [
        document.querySelector("header"),
        document.querySelector("section[aria-labelledby='hero-heading']"),
        document.querySelector("section[aria-labelledby='service-highlights-heading']"),
        document.querySelector("section[aria-labelledby='about-heading']"),
        document.querySelector("section[aria-labelledby='core-services-heading']"),
        document.querySelector("section[aria-labelledby='why-choose-heading']"),
        document.querySelector("section[aria-labelledby='featured-projects-heading']"),
        document.querySelector("section[aria-labelledby='working-process-heading']"),
        document.querySelector("section[aria-labelledby='products-heading']"),
        document.querySelector("section[aria-labelledby='testimonials-heading']"),
        document.querySelector("section[aria-labelledby='faqs-heading']"),
        document.querySelector("section[aria-labelledby='contact-cta-heading']"),
        document.querySelector("footer"),
      ];

      const missing = elements
        .map((el, idx) => (el ? null : idx + 1))
        .filter((v): v is number => v !== null);

      let inStrictOrder = missing.length === 0;
      for (let i = 0; i < elements.length - 1; i++) {
        const current = elements[i];
        const next = elements[i + 1];
        if (!current || !next) {
          inStrictOrder = false;
          break;
        }
        const isFollowing =
          (current.compareDocumentPosition(next) &
            Node.DOCUMENT_POSITION_FOLLOWING) !==
          0;
        if (!isFollowing) {
          inStrictOrder = false;
          break;
        }
      }

      return { count: elements.filter(Boolean).length, missing, inStrictOrder };
    });

    expect(orderResult.missing).toEqual([]);
    expect(orderResult.count).toBe(13);
    expect(orderResult.inStrictOrder).toBe(true);
  });

  test("all 6 confirmed service pages return 200 with unique H1, unique meta description, and Request a Quotation CTA", async ({
    page,
  }) => {
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();

    for (const service of CONFIRMED_SERVICE_SLUGS) {
      const response = await page.goto(`/services/${service.slug}`);
      expect(response?.status(), `Status for ${service.slug}`).toBe(200);

      const h1 = page.getByRole("heading", { level: 1, name: service.title });
      await expect(h1).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);

      const pageTitle = await page.title();
      const metaDescription = await page
        .locator('meta[name="description"]')
        .getAttribute("content");

      expect(pageTitle).toContain(service.title);
      expect(metaDescription).toBeTruthy();
      expect(seenTitles.has(pageTitle)).toBe(false);
      expect(seenDescriptions.has(metaDescription ?? "")).toBe(false);
      seenTitles.add(pageTitle);
      seenDescriptions.add(metaDescription ?? "");

      const cta = page
        .locator(`a[href="/request-quotation?service=${encodeURIComponent(service.slug)}"]`)
        .first();
      await expect(cta).toBeVisible();
      await expect(cta).toContainText("Request a Quotation");
    }
  });

  test("design-tokens route is excluded from sitemap.xml and disallowed in robots.txt", async ({
    request,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).not.toContain("/design-tokens");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /design-tokens/");
  });

  test("public enquiry workflow submits /request-quotation to POST /api/enquiries and receives HTTP 200", async ({
    page,
  }) => {
    const testIp = `203.0.113.${Math.floor(200 + Math.random() * 50)}`;
    await page.route("**/api/enquiries", async (route) => {
      const headers = {
        ...route.request().headers(),
        "x-forwarded-for": testIp,
      };
      await route.continue({ headers });
    });

    await page.goto("/request-quotation?service=solar-water-pumping");

    await page.getByLabel("Full Name *").fill("Sita Adhikari");
    await page.getByLabel("Email Address *").fill("sita.adhikari@example.com");
    await page.getByLabel("Phone / WhatsApp *").fill("+977 9844377399");
    await page.getByLabel("Company / Organization (Optional)").fill("Sarlahi Agro Farm");
    await page.getByLabel("Site Location (Optional)").fill("Lalbandi-06, Sarlahi");
    await page
      .getByLabel("Project / Requirement Details *")
      .fill("Requesting quotation for a 3 HP solar water pumping installation for irrigation.");

    const [apiResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("/api/enquiries") &&
          res.request().method() === "POST",
      ),
      page.getByRole("button", { name: "Submit Quotation Request" }).click(),
    ]);

    expect(apiResponse.status()).toBe(200);
    const json = (await apiResponse.json()) as { ok?: boolean };
    expect(json.ok).toBe(true);

    await expect(
      page.getByText(/Quotation request submitted successfully/i),
    ).toBeVisible();
  });
});
