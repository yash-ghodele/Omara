import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/collections",
  "/collections/curtains",
  "/collections/blinds",
  "/collections/rugs-carpets",
  "/collections/bedsheets-quilts",
  "/collections/sofa-covers",
  "/collections/decor",
  "/studio",
  "/protect",
  "/homes",
  "/homes/chhatrapati-sambhajinagar-placeholder",
  "/story",
  "/services",
  "/trade",
  "/visit",
  "/book",
  "/faq",
  "/privacy",
  "/terms",
];

test.describe("Omara Phase 1 smoke suite", () => {
  for (const route of ALL_ROUTES) {
    test(`route ${route} renders with header and footer`, async ({ page }) => {
      const pageErrors: Error[] = [];
      page.on("pageerror", (error) => pageErrors.push(error));

      const response = await page.goto(route, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status()).toBe(200);

      await expect(page.locator("header")).toBeVisible();
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.getByText("Built by The Creative Unit")).toBeVisible();
      expect(pageErrors).toEqual([]);
    });
  }

  test("not-found route returns 404 and branded copy", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist", {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", {
        name: /This corner of the house isn't styled yet/i,
      })
    ).toBeVisible();
  });

  test("sitemap.xml and robots.txt respond with 200", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
  });

  test("header scroll transition, mobile menu, and reduced motion work", async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    const header = page.locator("header");
    await expect(header).toHaveAttribute("data-scrolled", "false");

    await page.evaluate(() => window.scrollTo(0, 140));
    await expect(header).toHaveAttribute("data-scrolled", "true");

    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
      const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    } else {
      await expect(
        page.getByRole("navigation", { name: "Primary" })
      ).toBeVisible();
    }
  });
});
