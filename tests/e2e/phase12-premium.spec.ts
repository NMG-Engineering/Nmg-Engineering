import { expect, test } from "@playwright/test";

test.describe("Phase 12 Creative Redesign, Motion Stack & Visual Verification", () => {
  test("hero renders generated solar farm visual, bento grids, and AMC spotlight with loaded images", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /POWERING NEPAL'S FUTURE/i }),
    ).toBeVisible();
    await expect(page.getByText(/Clean Energy\.\.\. Brighter Tomorrow\./i).first()).toBeVisible();

    const heroImg = page
      .locator("section[aria-labelledby='hero-heading'] img")
      .first();
    await expect(heroImg).toBeVisible();
    const heroLoaded = await heroImg.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
    );
    expect(heroLoaded).toBe(true);

    // Bento Service Highlights, Stats, Featured Projects, Why Choose, & AMC Spotlight
    await expect(
      page.locator("section[aria-labelledby='service-highlights-heading']"),
    ).toBeVisible();
    await expect(
      page.locator("section[aria-labelledby='amc-spotlight-heading']"),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Get AMC Quote/i })).toBeVisible();

    const mainText = await page.locator("main").innerText();
    expect(mainText).not.toContain("Empty state");
    expect(mainText).not.toContain("[PLACEHOLDER");
    expect(mainText).toContain("For over 5 years, NMG Engineering Solutions");
    expect(mainText).toContain("Years of Excellence");
    expect(mainText).toContain("500+");
    expect(mainText).toContain("30 KW Hybrid System");
    expect(mainText).toContain("20 KW Hybrid System");
    expect(mainText).toContain("Radio Bandhan, Godaita");
    expect(mainText).toContain("Residential");
    expect(mainText).toContain("Government");
  });

  test("contact details appear only in footer (never repeated inside main)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const mainText = await page.locator("main").innerText();
    expect(mainText).not.toContain("9844377399");
    expect(mainText).not.toContain("nmgengineeringsolution@gmail.com");

    const footerText = await page.locator("footer").innerText();
    expect(footerText).toContain("+977 9844377399");
    expect(footerText).toContain("nmgengineeringsolution@gmail.com");
    expect(footerText).toContain("Lalbandi-07, Sarlahi, Nepal");
  });

  test("sticky CTA appears after 30% scroll and can be dismissed", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const sticky = page.locator("[data-sticky-cta='visible']");
    await expect(sticky).toHaveCount(0);

    await page.evaluate(() => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo(0, Math.ceil(scrollable * 0.45));
      window.dispatchEvent(new Event("scroll"));
    });

    await expect(sticky).toBeVisible();
    await expect(
      sticky.getByRole("link", { name: "Request a Quotation" }),
    ).toBeVisible();
    await expect(
      sticky.getByRole("link", { name: "Chat on WhatsApp" }),
    ).toBeVisible();

    await sticky
      .getByRole("button", { name: "Dismiss quick quotation bar" })
      .click();
    await expect(sticky).toHaveCount(0);
  });

  test("prefers-reduced-motion disables new animations and maintains zero overflow at 360/768/1440", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");

      await expect(page.locator("[data-preloader='motion']")).toHaveCount(0);
      await expect(page.locator("[data-reveal='motion']")).toHaveCount(0);
      await expect(
        page.locator("[data-marquee='static']").first(),
      ).toBeVisible();
      await expect(
        page.locator("[data-section-divider='static']").first(),
      ).toBeVisible();

      const noOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      );
      expect(noOverflow, `Overflow at width ${width}`).toBe(true);
    }
  });
});
