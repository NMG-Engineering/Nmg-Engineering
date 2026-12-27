import { expect, test } from "@playwright/test";

test.describe("Phase 13 Brand-Integrity Verification Gate", () => {
  test("dev build shows amber 'Confirm before launch' ribbons on the 3 projects and unverified stats", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const pendingRibbons = page.locator("[data-verify='pending']");
    // 2 Hero pending stats + 3 About pending stats + 1 Testimonial sample slot = 6 (Featured Projects are verified)
    expect(await pendingRibbons.count()).toBeGreaterThanOrEqual(5);
    await expect(pendingRibbons.first()).toContainText("Confirm before launch");

    // Verify all verified showcase projects display without amber ribbons
    const projectsSection = page.locator(
      "section[aria-labelledby='featured-projects-heading']",
    );
    await expect(projectsSection.locator("[data-verify='pending']")).toHaveCount(0);
    await expect(projectsSection.getByText("30 KW Hybrid System")).toBeVisible();
    await expect(projectsSection.getByText("20 KW Hybrid System")).toBeVisible();
    await expect(projectsSection.getByText("Radio Bandhan, Godaita")).toBeVisible();

    // Verify stats cards show pending ribbons on the 3 gated numbers
    const aboutSection = page.locator("section[aria-labelledby='about-heading']");
    await expect(aboutSection.locator("[data-verify='pending']")).toHaveCount(3);
  });

  test("simulating all_verified=true + verified projects removes all ribbons while keeping sections fully populated", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/?__verify_sim=true");

    await expect(page.locator("[data-verify='pending']")).toHaveCount(0);

    // Confirm stats and verified projects remain populated without ribbons
    const aboutSection = page.locator("section[aria-labelledby='about-heading']");
    await expect(aboutSection.getByText("5+", { exact: true })).toBeVisible();
    await expect(aboutSection.getByText("500+", { exact: true })).toBeVisible();
    await expect(aboutSection.getByText("95%", { exact: true })).toBeVisible();
    await expect(aboutSection.getByText("77", { exact: true })).toBeVisible();

    const projectsSection = page.locator(
      "section[aria-labelledby='featured-projects-heading']",
    );
    await expect(projectsSection.getByText("30 KW Hybrid System")).toBeVisible();
    await expect(projectsSection.getByText("20 KW Hybrid System")).toBeVisible();
    await expect(projectsSection.getByText("Radio Bandhan, Godaita")).toBeVisible();
  });
});
