import { expect, test } from "@playwright/test";
import AxeBuilder from "axe-core";

test.describe("Phase 02 Design System & Layout Shell", () => {
  test("360px mobile viewport has zero horizontal overflow and sheet opens/traps/closes on Esc", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    });
    expect(overflow).toBe(true);

    const trigger = page.locator("button[aria-controls='mobile-nav-sheet']");
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    // Verify focus moves inside the sheet dialog and stays trapped within it
    await page.keyboard.press("Tab");
    const focusedInsideSheet = await page.evaluate(() => {
      const sheet = document.querySelector("[data-slot='sheet-content']");
      return Boolean(sheet && sheet.contains(document.activeElement));
    });
    expect(focusedInsideSheet).toBe(true);

    // Escape closes the sheet and restores focus to trigger
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    const focusReturned = await page.evaluate(() => {
      return document.activeElement?.getAttribute("aria-label") === "Open navigation menu";
    });
    expect(focusReturned).toBe(true);
  });

  test("desktop header is keyboard-operable with visible focus rings", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // First Tab lands on Skip Link
    await page.keyboard.press("Tab");
    const skipHref = await page.evaluate(
      () => (document.activeElement as HTMLElement | null)?.getAttribute("href"),
    );
    expect(skipHref).toBe("#main-content");

    // Second Tab lands on Header logo link with visible focus ring
    await page.keyboard.press("Tab");
    const activeInfo = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      return {
        tag: el?.tagName,
        href: el?.getAttribute("href"),
        boxShadow: el ? getComputedStyle(el).boxShadow : "",
      };
    });
    expect(activeInfo.tag).toBe("A");
    expect(activeInfo.href).toBe("/");
    expect(activeInfo.boxShadow).not.toBe("none");
  });

  test("prefers-reduced-motion disables structural motion animations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await expect(page.locator("header")).toHaveAttribute("data-reduced-motion", "true");
    await expect(page.locator("section[aria-labelledby='hero-heading']")).toHaveAttribute(
      "data-reduced-motion",
      "true",
    );
  });

  test("/design-tokens renders swatches, type scale, AA ratios, and passes axe-core", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/design-tokens");

    await expect(page.getByRole("heading", { name: "NMG Engineering Design Tokens" })).toBeVisible();
    await expect(page.getByText("#0B1726").first()).toBeVisible();
    await expect(page.getByText("#16865B").first()).toBeVisible();
    await expect(page.getByText("#C81E7A").first()).toBeVisible();
    await expect(page.getByText("4.57:1").first()).toBeVisible();

    await page.addScriptTag({ content: AxeBuilder.source });
    const results = await page.evaluate(async () => {
      // @ts-expect-error axe is injected onto window
      return await window.axe.run(document);
    });
    const severe = results.violations.filter(
      (v: { impact?: string }) => v.impact === "critical" || v.impact === "serious",
    );
    expect(severe).toEqual([]);
  });
});
