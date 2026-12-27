import { expect, test } from "@playwright/test";
import AxeBuilder from "axe-core";

test.describe("Phase 16 Official NMG Logo, Plate Contrast, Favicons & OG Asset", () => {
  test("header, preloader, footer, and admin login render official NMG logo with white plates on navy", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Capture preloader while active on initial navigation
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const preloader = page.locator("[data-preloader='motion']");
    if ((await preloader.count()) > 0) {
      const preImg = preloader.locator("img");
      await expect(preImg).toHaveAttribute("alt", "NMG Engineering Solutions Pvt. Ltd.");
      expect(await preImg.getAttribute("src")).toContain("/images/logo/nmg-logo");

      const prePlateBg = await preloader
        .locator("[data-logo-plate='true']")
        .evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(prePlateBg).toBe("rgb(255, 255, 255)");
    }

    // Header logo at scroll=0 sits in white plate over hero top, switches to transparent on scroll
    const headerImg = page.locator("header img").first();
    await expect(headerImg).toBeVisible();
    await expect(headerImg).toHaveAttribute("alt", "NMG Engineering Solutions Pvt. Ltd.");
    expect(await headerImg.getAttribute("src")).toContain("/images/logo/nmg-logo");
    expect(
      await headerImg.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0),
    ).toBe(true);
    await expect(page.locator("header [data-logo-plate='true']")).toBeVisible();

    await page.evaluate(() => {
      window.scrollTo(0, 220);
      window.dispatchEvent(new Event("scroll"));
    });
    await expect(page.locator("header [data-logo-plate='true']")).toHaveCount(0);
    expect(await headerImg.getAttribute("src")).toContain(
      "/images/logo/nmg-logo-transparent.png",
    );

    // Footer logo renders inside white plate on dark navy
    const footerPlate = page.locator("footer [data-logo-plate='true']");
    await expect(footerPlate).toBeVisible();
    const footerPlateBg = await footerPlate.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    expect(footerPlateBg).toBe("rgb(255, 255, 255)");
    const footerImg = footerPlate.locator("img");
    await expect(footerImg).toHaveAttribute("alt", "NMG Engineering Solutions Pvt. Ltd.");
    expect(await footerImg.getAttribute("src")).toContain("/images/logo/nmg-logo");

    // Admin login renders official logo directly on card surface
    await page.goto("/admin/login");
    const loginImg = page.locator("main img").first();
    await expect(loginImg).toBeVisible();
    await expect(loginImg).toHaveAttribute("alt", "NMG Engineering Solutions Pvt. Ltd.");
    expect(await loginImg.getAttribute("src")).toContain("/images/logo/nmg-logo");
  });

  test("head icon/manifest links resolve 200 and OG image is reachable", async ({
    page,
    request,
  }) => {
    await page.goto("/");

    const iconHrefs = await page.evaluate(() => {
      const links = Array.from(
        document.querySelectorAll(
          "head link[rel='icon'], head link[rel='apple-touch-icon'], head link[rel='manifest']",
        ),
      );
      return links
        .map((l) => l.getAttribute("href"))
        .filter((h): h is string => Boolean(h));
    });

    expect(iconHrefs).toContain("/favicon.ico");
    expect(iconHrefs).toContain("/icon-192.png");
    expect(iconHrefs).toContain("/icon-512.png");
    expect(iconHrefs).toContain("/apple-icon.png");
    expect(iconHrefs).toContain("/manifest.webmanifest");

    for (const href of [...iconHrefs, "/opengraph-image.png", "/images/logo/nmg-logo.png", "/images/logo/nmg-logo-transparent.png", "/images/logo/nmg-logo-white-bg.png"]) {
      const res = await request.get(href);
      expect(res.status(), `Expected 200 for ${href}`).toBe(200);
    }
  });

  test("passes axe-core, preserves zero horizontal overflow at 360/768/1440, and keeps CLS <= 0.1", async ({
    page,
  }) => {
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      await page.goto("/");
      const noOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      );
      expect(noOverflow, `Horizontal overflow at ${width}px`).toBe(true);
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.addInitScript(() => {
      (window as unknown as { __clsLogo: number }).__clsLogo = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          };
          if (!shift.hadRecentInput) {
            (window as unknown as { __clsLogo: number }).__clsLogo += shift.value;
          }
        }
      });
      observer.observe({ type: "layout-shift", buffered: true });
    });

    await page.goto("/");
    await page.waitForTimeout(950);
    const cls = await page.evaluate(
      () => (window as unknown as { __clsLogo: number }).__clsLogo,
    );
    expect(cls).toBeLessThanOrEqual(0.1);

    await page.addScriptTag({ content: AxeBuilder.source });
    const axeRes = await page.evaluate(async () => {
      // @ts-expect-error axe injected onto window
      return await window.axe.run(document);
    });
    const severe = axeRes.violations.filter(
      (v: { impact?: string }) => v.impact === "critical" || v.impact === "serious",
    );
    expect(severe).toEqual([]);
  });
});
