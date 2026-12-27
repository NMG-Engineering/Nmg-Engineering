import { expect, test } from "@playwright/test";
import AxeBuilder from "axe-core";

test.describe("Phase 14 Engineering Utility, Skeletons, Resources & Consent", () => {
  test("solar calculator computes real-time kW, NPR savings, and CO2 offset", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const billInput = page.getByLabel("Average Monthly Electricity Bill (NPR)");
    const sizeOut = page.getByTestId("calc-system-size");
    const savingsOut = page.getByTestId("calc-monthly-savings");
    const co2Out = page.getByTestId("calc-co2-offset");

    await expect(billInput).toBeVisible();
    await expect(sizeOut).toContainText("kW");

    await billInput.fill("24000");
    const largerKw = await sizeOut.innerText();
    const largerSavings = await savingsOut.innerText();
    const largerCo2 = await co2Out.innerText();

    expect(parseFloat(largerKw)).toBeGreaterThan(10);
    expect(largerSavings).toContain("NPR");
    expect(largerCo2).toContain("kg/yr");

    // Optional roof area cap check
    await page.getByLabel("Roof Area (sq ft — optional)").fill("500");
    await expect(sizeOut).toContainText("5.0 kW");
  });

  test("cookie banner appears cleanly, stores preference in localStorage, and passes axe-core", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const banner = page.locator("[data-cookie-banner='visible']");
    await expect(banner).toBeVisible();

    await page.addScriptTag({ content: AxeBuilder.source });
    const axeRes = await page.evaluate(async () => {
      // @ts-expect-error axe injected onto window
      return await window.axe.run(document);
    });
    const severe = axeRes.violations.filter(
      (v: { impact?: string }) => v.impact === "critical" || v.impact === "serious",
    );
    expect(severe).toEqual([]);

    await banner.getByRole("button", { name: "Accept" }).click();
    await expect(banner).toBeHidden();

    const stored = await page.evaluate(() =>
      window.localStorage.getItem("nmg_ga_consent"),
    );
    expect(stored).toBe("accepted");

    await page.reload();
    await expect(banner).toHaveCount(0);
  });

  test("resources page and admin resources endpoint work safely", async ({
    page,
    request,
  }) => {
    await page.goto("/resources");
    await expect(
      page.getByRole("heading", { level: 1, name: "Resources & Downloads" }),
    ).toBeVisible();

    const uploadRes = await request.get("/api/admin/resources/upload");
    expect(uploadRes.status()).toBe(401);

    // Check font-feature-settings tabular numbers & optical sizing on body
    const typo = await page.evaluate(() => {
      const style = getComputedStyle(document.body);
      return {
        features: style.fontFeatureSettings,
        optical: style.fontOpticalSizing,
      };
    });
    expect(typo.features).toContain("tnum");
    expect(typo.optical).toBe("auto");
  });
});
