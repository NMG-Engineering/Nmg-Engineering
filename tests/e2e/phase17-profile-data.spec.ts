import { expect, test } from "@playwright/test";

test.describe("Phase 17 Official Company Profile Data Verification", () => {
  test("homepage JSON-LD, Featured Projects, and Business Model render verified company profile facts", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const ldJsonScripts = await page
      .locator('script[type="application/ld+json"]')
      .allInnerTexts();
    const combinedSchemas = ldJsonScripts.join("\n");
    expect(combinedSchemas).toContain("NMG Engineering Solution Pvt. Ltd.");
    expect(combinedSchemas).toContain("Lalbandi-07, Sarlahi");

    const projectsSection = page.locator(
      "section[aria-labelledby='featured-projects-heading']",
    );
    await expect(projectsSection.locator("[data-verify='pending']")).toHaveCount(0);
    await expect(projectsSection.getByText("30 KW Hybrid System")).toBeVisible();
    await expect(projectsSection.getByText("Kaudena Samudayak Hospital")).toBeVisible();

    const whySection = page.locator("section[aria-labelledby='why-choose-heading']");
    await expect(whySection.getByText("Our Business Model")).toBeVisible();
    await expect(whySection.getByText("Solar Installations")).toBeVisible();
    await expect(whySection.getByText("Inverter, Battery & Panel Sales")).toBeVisible();
    await expect(whySection.getByText("Energy Audit Service Fees")).toBeVisible();
    await expect(
      whySection.getByText("Annual Maintenance Contracts (AMC)"),
    ).toBeVisible();
  });

  test("/projects renders all 10 verified company profile projects with exact technical specs", async ({
    page,
  }) => {
    await page.goto("/projects");

    const mainText = await page.locator("main").innerText();
    const expectedTitles = [
      "30 KW Hybrid System",
      "20 KW Hybrid System",
      "6 KW Hybrid System",
      "8 KW Hybrid System",
      "25 KW On-Grid Solar System",
      "Solar Drinking Water Project",
      "Solar Irrigation Project",
      "Centralized Solar Street Light",
    ];
    for (const title of expectedTitles) {
      expect(mainText).toContain(title);
    }

    expect(mainText).toContain("Kaudena Samudayak Hospital");
    expect(mainText).toContain("49x 615WP Solar Panel");
    expect(mainText).toContain("Kaudena Municipality Office");
    expect(mainText).toContain("Radio Bandhan, Godaita");
    expect(mainText).toContain("Hariwon Media, Godaita");
    expect(mainText).toContain("Mathyani Rural Municipality, Dhanusha");
    expect(mainText).toContain(
      "Shree Mahendra Ratan Jaggarnath Laxmuniya Namuna Bidhalaya, Sarlahi",
    );
    expect(mainText).toContain("Hotel Lumbini");
    expect(mainText).toContain("Malangwa-Bishnupur, Sarlahi");
    await expect(
      page.getByRole("link", { name: "Inspect Technical Scope" }),
    ).toHaveCount(10);
  });

  test("/services renders all 8 confirmed services including Backup Power and Energy Audit", async ({
    page,
  }) => {
    await page.goto("/services");

    const main = page.locator("main");
    await expect(main.getByText("Solar Panel Supply & Delivery")).toBeVisible();
    await expect(main.getByText("Solar System Installation")).toBeVisible();
    await expect(
      main.getByText("Solar System Maintenance & Servicing"),
    ).toBeVisible();
    await expect(main.getByText("Electrical Installation")).toBeVisible();
    await expect(main.getByText("Electrical Maintenance")).toBeVisible();
    await expect(main.getByText("Solar Water Pumping")).toBeVisible();
    await expect(main.getByText("Backup Power Systems")).toBeVisible();
    await expect(main.getByText("Energy Audit & Efficiency Services")).toBeVisible();
  });

  test("/about renders Co-Founders, 2023-2027-2031 Vision Timeline, and Competitive Advantage", async ({
    page,
  }) => {
    await page.goto("/about");

    const mainText = await page.locator("main").innerText();
    expect(mainText).toContain("Er. Pushparaj Kandel");
    expect(mainText).toContain("Er. Nitesh Kumar Mandal");
    expect(mainText).toContain("Electrical and Electronics Engineer, KU2021");
    expect(mainText).toContain("2023");
    expect(mainText).toContain("Foundation & Market Entry");
    expect(mainText).toContain("2027");
    expect(mainText).toContain("Expansion & Diversification");
    expect(mainText).toContain("2031");
    expect(mainText).toContain("Market Leadership & Innovation");
    expect(mainText).toContain("Engineering-first approach");
    expect(mainText).toContain("5-Years-Plus Experienced Team");
  });
});
