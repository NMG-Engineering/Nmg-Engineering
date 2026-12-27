import { expect, test } from "@playwright/test";
import AxeBuilder from "axe-core";

test.describe("Phase 03 Public Pages & Quotation Flow", () => {
  test("dynamic service page renders structured specs and handles 404 for unknown slug", async ({
    page,
  }) => {
    const okRes = await page.goto("/services/solar-panel-supply");
    expect(okRes?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { level: 1, name: "Solar Panel Supply & Delivery" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Scope of Work" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Technical Specifications" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Request a Quotation/i }).first()).toBeVisible();

    await page.addScriptTag({ content: AxeBuilder.source });
    const axeRes = await page.evaluate(async () => {
      // @ts-expect-error axe injected onto window
      return await window.axe.run(document);
    });
    const severe = axeRes.violations.filter(
      (v: { impact?: string }) => v.impact === "critical" || v.impact === "serious",
    );
    expect(severe).toEqual([]);

    const missingRes = await page.goto("/services/nonexistent-slug");
    expect(missingRes?.status()).toBe(404);
  });

  test("dynamic project and product skeleton routes render empty-state cards with 200", async ({
    page,
  }) => {
    const projectRes = await page.goto("/projects/any-slug");
    expect(projectRes?.status()).toBe(200);
    await expect(page.getByText("No projects published yet")).toBeVisible();

    const productRes = await page.goto("/products/any-slug");
    expect(productRes?.status()).toBe(200);
    await expect(page.getByText("No products published yet")).toBeVisible();
  });

  test("/request-quotation validates empty submit, invalid email, and submits valid payload", async ({
    page,
  }) => {
    await page.goto("/request-quotation");

    const submitButton = page.getByRole("button", {
      name: "Submit Quotation Request",
    });

    // 1. Empty form submission -> required field validation errors
    await submitButton.click();
    await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
    await expect(page.getByText("Please enter a valid phone number")).toBeVisible();
    await expect(page.getByText("Message must be at least 10 characters")).toBeVisible();

    // 2. Invalid email format -> email format error
    await page.getByLabel("Full Name *").fill("Sita Sharma");
    await page.getByLabel("Email Address *").fill("not-an-email");
    await page.getByLabel("Phone / WhatsApp *").fill("+977 9844377399");
    await page
      .getByLabel("Project / Requirement Details *")
      .fill("Need a 5kW rooftop solar quotation for Lalbandi.");
    await submitButton.click();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();

    // 3. Valid submission -> POST /api/enquiries returns 200 and displays Sonner success toast
    await page.getByLabel("Email Address *").fill("sita.sharma@example.com");

    // Select a service via shadcn Select
    await page.getByRole("combobox").click();
    await page.getByRole("option", { name: "Solar Water Pumping" }).click();

    const [apiResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("/api/enquiries") && res.request().method() === "POST",
      ),
      submitButton.click(),
    ]);

    expect(apiResponse.status()).toBe(200);
    await expect(
      page.getByText(/Quotation request submitted successfully/i),
    ).toBeVisible();
  });
});
