import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the Skills section", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "Skills" link.
    await page.goto("/");
    const skills = page.getByRole("link", { name: "Skills", exact: true });
    await expect(skills).toBeVisible();
    await expect(skills).toHaveAttribute("href", "#skills");

    // Click the "Skills" header tab.
    await skills.click();
    await expect(page).toHaveURL(/#skills$/);
    await expect(page.getByRole("heading", { name: "The stack behind the confidence." })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1280);
  });
});
