import { expect, test } from "@playwright/test";

test.describe("Phase 04 Motion & Core Web Vitals", () => {
  test("prefers-reduced-motion: reduce completely disables scroll reveals and hover lifts", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/");
    await expect(page.locator("[data-page-transition='static']")).toBeVisible();
    await expect(page.locator("[data-reveal='motion']")).toHaveCount(0);
    expect(await page.locator("[data-reveal='static']").count()).toBeGreaterThanOrEqual(11);

    await page.goto("/services");
    await expect(page.locator("[data-stagger='static']")).toBeVisible();
    await expect(page.locator("[data-stagger='motion']")).toHaveCount(0);
    await expect(page.locator("[data-service-card='motion']")).toHaveCount(0);

    const firstCard = page.locator("[data-service-card='static']").first();
    await expect(firstCard).toBeVisible();
    await firstCard.hover();

    const transformAfterHover = await firstCard.evaluate(
      (el) => getComputedStyle(el).transform,
    );
    expect(transformAfterHover).toBe("none");
  });

  test("hover states on service cards do not cause horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/services");

    const cards = page.locator("[data-service-card='motion']");
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBe(8);

    for (let i = 0; i < count; i++) {
      await cards.nth(i).hover();
      const noOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      );
      expect(noOverflow).toBe(true);
    }
  });

  test("homepage maintains zero CLS during scroll reveals", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.addInitScript(() => {
      (window as unknown as { __clsScore: number }).__clsScore = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          };
          if (!shift.hadRecentInput) {
            (window as unknown as { __clsScore: number }).__clsScore += shift.value;
          }
        }
      });
      observer.observe({ type: "layout-shift", buffered: true });
    });

    await page.goto("/");
    await page.evaluate(async () => {
      const step = 500;
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
    });

    const clsScore = await page.evaluate(
      () => (window as unknown as { __clsScore: number }).__clsScore,
    );
    expect(clsScore).toBeLessThanOrEqual(0.1);
  });
});
