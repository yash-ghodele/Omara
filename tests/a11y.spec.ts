import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES_TO_AUDIT = [
  "/",
  "/collections",
  "/collections/curtains",
  "/story",
  "/services",
  "/visit",
  "/faq",
  "/trade",
  "/studio",
  "/protect",
  "/homes",
  "/book",
  "/privacy",
  "/terms",
];

test.describe("WCAG 2.1 AA accessibility & contrast audit (axe-core)", () => {
  for (const route of ROUTES_TO_AUDIT) {
    test(`${route} has zero critical or serious axe violations`, async ({
      page,
    }) => {
      await page.goto(route, { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const blockingViolations = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );

      expect(
        blockingViolations,
        blockingViolations
          .map(
            (v) =>
              `${v.id} (${v.impact}): ${v.help} -> ${v.nodes.map((n) => n.html).join(" | ")}`
          )
          .join("\n")
      ).toEqual([]);
    });
  }
});
