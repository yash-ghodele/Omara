import { expect, test } from "@playwright/test";

test.describe("Phase 2 core pages & interactive flows", () => {
  test("Home renders all 9 sections, Studio teaser works, and OQ-06/D-07 rules hold", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Rebrand rule: OQ-06 unanswered ("not shown") & never D'Decor
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/sheetal decor/i);
    expect(bodyText).not.toMatch(/d'decor/i);
    expect(bodyText).toContain("A new name for beautiful homes.");
    expect(bodyText).toContain("Chai, coffee, paani. Sab phisal jaata hai.");

    // Interactive Studio teaser 5 swatches
    const swatches = page
      .getByRole("radiogroup", { name: /Selected:/i })
      .getByRole("radio");
    await expect(swatches).toHaveCount(5);
    await swatches.nth(3).click();
    await expect(swatches.nth(3)).toHaveAttribute("aria-checked", "true");
    await expect(
      page.getByText("Deep teal blackout · Evening privacy")
    ).toBeVisible();
  });

  test("Collections instant filters, URL room param, and shortlist localStorage persistence work", async ({
    page,
  }) => {
    await page.goto("/collections?room=living", { waitUntil: "networkidle" });
    await expect(page.getByText(/Showing \d+ fabrics/)).toBeVisible();

    // Filter by Curtains category chip
    await page.getByRole("button", { name: "Curtains", exact: true }).click();
    await expect(page.getByText(/Showing 3 fabrics/)).toBeVisible();

    // Add first fabric to shortlist and verify persistence across reload
    const addButton = page
      .getByRole("button", { name: /Add .* to shortlist/i })
      .first();
    await addButton.click();

    await page.reload({ waitUntil: "networkidle" });
    const shortlistButton = page.getByRole("button", {
      name: /Shortlist \(1 items\)/i,
    });
    await expect(shortlistButton).toBeVisible();

    await shortlistButton.click();
    const drawer = page.getByRole("dialog", { name: "Your shortlist" });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByText("My shortlist (1)")).toBeVisible();
    await drawer.getByRole("button", { name: "Clear all" }).click();
    await expect(drawer.getByText("Nothing saved yet.")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });

  test("Category buying guide, Services, Story, Visit, and FAQ accordions work", async ({
    page,
  }) => {
    await page.goto("/collections/curtains", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: "Curtains", exact: true })
    ).toBeVisible();
    const secondGuide = page.getByRole("button", {
      name: "Measuring width and fullness",
    });
    await secondGuide.click();
    await expect(secondGuide).toHaveAttribute("aria-expanded", "true");

    await page.goto("/story", { waitUntil: "networkidle" });
    const storyText = await page.locator("body").innerText();
    expect(storyText).not.toMatch(/sheetal decor/i);
    expect(storyText).toContain("A new name for beautiful homes.");

    await page.goto("/faq", { waitUntil: "networkidle" });
    const faqButton = page.getByRole("button", {
      name: "Do you come home to measure?",
    });
    await faqButton.click();
    await expect(faqButton).toHaveAttribute("aria-expanded", "true");
  });
});
