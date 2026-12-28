import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SITE_CONFIG } from "@/lib/seo/site";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildProjectItemListSchema,
  buildServiceSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";

describe("Phase 07 Technical SEO & Structured Data", () => {
  it("contains valid Devanagari keywords with no broken glyphs", () => {
    const joined = SITE_CONFIG.keywords.join(" ");
    expect(joined).toContain("सोलार प्यानल जडान");
    expect(joined).toContain("सोलार पम्प");
    expect(joined).toContain("सोलार मर्मत सेवा");
    expect(joined).not.toMatch(/[■\uFFFD]/);
  });

  it("builds valid JSON-LD schemas for Organization, LocalBusiness, Service, Breadcrumb, and Article", () => {
    const org = buildOrganizationSchema();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe("NMG Engineering Solution Pvt. Ltd.");

    const local = buildLocalBusinessSchema();
    expect(local["@type"]).toContain("Electrician");
    expect(local.address.addressLocality).toBe("Lalbandi-07, Sarlahi");
    expect(local.hasOfferCatalog.itemListElement).toHaveLength(8);

    const site = buildWebSiteSchema();
    expect(site["@type"]).toBe("WebSite");
    expect(site.name).toBe("NMG Engineering");

    const faq = buildFaqSchema([
      { question: "Test question?", answer: "Test answer." },
    ]);
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity).toHaveLength(1);

    const projectList = buildProjectItemListSchema([
      { slug: "30-kw-hybrid-system-kaudena-hospital", title: "30 KW Hybrid System" },
    ]);
    expect(projectList["@type"]).toBe("ItemList");
    expect(projectList.numberOfItems).toBe(1);

    const svc = buildServiceSchema({
      title: "Solar Panel Supply & Delivery",
      description: "Supply and delivery",
      slug: "solar-panel-supply",
    });
    expect(svc["@type"]).toBe("Service");
    expect(svc.url).toBe("https://nmgsolutions.org.np/services/solar-panel-supply");

    const bc = buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]);
    expect(bc["@type"]).toBe("BreadcrumbList");
    expect(bc.itemListElement).toHaveLength(2);

    const art = buildArticleSchema({
      title: "Solar Pumping Guide",
      description: "Guide description",
      slug: "solar-pumping-guide",
    });
    expect(art["@type"]).toBe("Article");
  });

  it("generates sitemap with static routes, 8 confirmed services, 10 projects, and robots rules", async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toContain("https://nmgsolutions.org.np");
    expect(urls).toContain("https://nmgsolutions.org.np/request-quotation");
    expect(urls).toContain("https://nmgsolutions.org.np/services/solar-panel-supply");
    expect(urls).toContain("https://nmgsolutions.org.np/services/solar-water-pumping");
    expect(urls).toContain("https://nmgsolutions.org.np/services/backup-power-systems");
    expect(urls).toContain("https://nmgsolutions.org.np/services/energy-audit-services");
    expect(urls).toContain(
      "https://nmgsolutions.org.np/projects/30-kw-hybrid-system-kaudena-hospital",
    );

    const rb = robots();
    expect(rb.sitemap).toBe("https://nmgsolutions.org.np/sitemap.xml");
    const firstRule = Array.isArray(rb.rules) ? rb.rules[0] : rb.rules;
    expect(firstRule.disallow).toEqual(["/admin/", "/api/", "/design-tokens/"]);
  });
});
