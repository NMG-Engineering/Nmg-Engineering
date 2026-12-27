import { expect, test } from "@playwright/test";
import AxeBuilder from "axe-core";

test.describe("Phase 09 Comprehensive QA Regression Suite", () => {
  test("happy path: Home -> Services -> Solar Panel Supply -> Request a Quotation -> Submit", async ({
    page,
  }) => {
    const testIp = `192.0.2.${Math.floor(10 + Math.random() * 200)}`;
    await page.route("**/api/enquiries", async (route) => {
      const headers = {
        ...route.request().headers(),
        "x-forwarded-for": testIp,
      };
      await route.continue({ headers });
    });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);

    await page
      .locator("a[href='/services/solar-panel-supply']")
      .first()
      .click();
    await expect(page).toHaveURL(/\/services\/solar-panel-supply$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Solar Panel Supply & Delivery" }),
    ).toBeVisible();

    await page
      .locator("a[href^='/request-quotation']")
      .first()
      .click();
    await expect(page).toHaveURL(/\/request-quotation/);

    await page.getByLabel("Full Name *").fill("Bikash Thapa");
    await page.getByLabel("Email Address *").fill("bikash@example.com");
    await page.getByLabel("Phone / WhatsApp *").fill("+977 9844377399");
    await page
      .getByLabel("Project / Requirement Details *")
      .fill("Interested in 10kW solar panel supply and delivery to Lalbandi.");

    await page.getByRole("button", { name: "Submit Quotation Request" }).click();
    await expect(
      page.getByText(/Quotation request submitted successfully/i),
    ).toBeVisible();
  });

  test("404 handling renders graceful page with link back to Home", async ({
    page,
  }) => {
    const res = await page.goto("/services/invalid-slug");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("link", { name: /Back to Home/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Home/i })).toHaveAttribute(
      "href",
      "/",
    );
  });

  test("all header and footer links resolve to HTTP 200", async ({ page, request }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const hrefs = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll("header a, footer a"));
      return Array.from(
        new Set(
          els
            .map((a) => a.getAttribute("href"))
            .filter((h): h is string => Boolean(h && h.startsWith("/"))),
        ),
      );
    });

    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of hrefs) {
      const r = await request.get(href);
      expect(r.status(), `Expected 200 for ${href}`).toBe(200);
    }
  });

  test("axe-core passes on key routes, skip link focuses main, and quotation labels are associated", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    for (const route of [
      "/",
      "/services/solar-panel-supply",
      "/request-quotation",
      "/contact",
    ]) {
      await page.goto(route);
      // Scroll through page so reveal animations complete before measuring settled color contrast
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight + 300; y += 300) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        await new Promise((r) => setTimeout(r, 900));
        window.scrollTo(0, 0);
      });
      await page.addScriptTag({ content: AxeBuilder.source });
      const results = await page.evaluate(async () => {
        // @ts-expect-error axe injected onto window
        return await window.axe.run(document);
      });
      const severe = results.violations.filter(
        (v: { impact?: string }) => v.impact === "critical" || v.impact === "serious",
      );
      expect(severe, `Axe violations on ${route}`).toEqual([]);
    }

    // Verify Skip to main content works on first Tab press
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    const focusedMainId = await page.evaluate(() => document.activeElement?.id);
    expect(focusedMainId).toBe("main-content");

    // Verify all visible inputs/textarea on /request-quotation have accessible labels
    await page.goto("/request-quotation");
    for (const label of [
      "Full Name *",
      "Email Address *",
      "Phone / WhatsApp *",
      "Company / Organization (Optional)",
      "Site Location (Optional)",
      "Project / Requirement Details *",
    ]) {
      await expect(page.getByLabel(label)).toBeVisible();
    }
  });

  test("responsive viewports (360, 375, 768, 1440) have zero overflow and >= 44px mobile touch targets", async ({
    page,
  }) => {
    for (const width of [360, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto("/");
      const noOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      );
      expect(noOverflow, `Horizontal overflow at ${width}px`).toBe(true);
    }

    // Mobile touch-target audit at 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const smallTargets = await page.evaluate(() => {
      const els = Array.from(
        document.querySelectorAll("header a, header button, main a, main button, footer a"),
      );
      const issues: string[] = [];
      for (const el of els) {
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.height < 43.5 || rect.width < 43.5) {
          issues.push(`${el.tagName}:${el.textContent?.trim()}(${Math.round(rect.width)}x${Math.round(rect.height)})`);
        }
      }
      return issues;
    });
    expect(smallTargets).toEqual([]);
  });

  test("edge cases: broken image fallback, network abort error state, and empty project/product cards", async ({
    page,
  }) => {
    // 1. Verified projects catalog on /projects and empty state on /products
    await page.goto("/projects");
    await expect(page.getByText("30 KW Hybrid System")).toBeVisible();
    await page.goto("/products");
    await expect(page.getByText("No products published yet")).toBeVisible();

    // 2. Broken image fallback
    await page.route("**/_next/image*", (route) => route.abort("failed"));
    await page.goto("/services/solar-panel-supply");
    await expect(page.locator("[data-image-fallback='true']").first()).toBeVisible();
    await page.unroute("**/_next/image*");

    // 3. Offline network failure on /request-quotation
    await page.route("**/api/enquiries", (route) => route.abort("failed"));
    await page.goto("/request-quotation");
    await page.getByLabel("Full Name *").fill("Offline Probe");
    await page.getByLabel("Email Address *").fill("offline@example.com");
    await page.getByLabel("Phone / WhatsApp *").fill("+977 9844377399");
    await page
      .getByLabel("Project / Requirement Details *")
      .fill("Testing offline error handling on quotation form.");
    await page.getByRole("button", { name: "Submit Quotation Request" }).click();

    await expect(page.locator("#main-content [role='alert']")).toContainText(
      /Network error/i,
    );
    await expect(
      page.getByRole("button", { name: "Submit Quotation Request" }),
    ).toBeEnabled();
  });
});
