import { expect, test } from "@playwright/test";

test.describe("Phase 06 Admin Auth & Guard", () => {
  test("visiting /admin/dashboard unauthenticated redirects to /admin/login", async ({
    page,
  }) => {
    await page.goto("/admin/dashboard");
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.getByRole("heading", { name: /Admin Sign In/i })).toBeVisible();
  });

  test("visiting other protected admin routes unauthenticated redirects to /admin/login", async ({
    page,
  }) => {
    for (const route of [
      "/admin/enquiries",
      "/admin/projects",
      "/admin/services",
      "/admin/settings",
    ]) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login/);
    }
  });

  test("logging in with invalid credentials shows error and stays on /admin/login", async ({
    page,
  }) => {
    await page.goto("/admin/login");

    await page.getByLabel("Admin Email").fill("invalid-user@example.com");
    await page.getByLabel("Password").fill("wrongpassword123");
    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("logging in with valid credentials redirects to /admin/dashboard when configured", async ({
    page,
  }) => {
    const email = process.env.TEST_ADMIN_EMAIL;
    const password = process.env.TEST_ADMIN_PASSWORD;
    test.skip(!email || !password, "Requires TEST_ADMIN_EMAIL & TEST_ADMIN_PASSWORD in env");

    await page.goto("/admin/login");
    await page.getByLabel("Admin Email").fill(email!);
    await page.getByLabel("Password").fill(password!);
    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page).toHaveURL(/\/admin\/dashboard/);
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  });
});
