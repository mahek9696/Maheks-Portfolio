import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the QA Lab section", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "QA Lab" link.
    await page.goto("/");
    const qaLab = page.getByRole("link", { name: "QA Lab", exact: true });
    await expect(qaLab).toBeVisible();
    await expect(qaLab).toHaveAttribute("href", "#qa-lab");

    // Click the "QA Lab" header tab.
    await qaLab.click();
    await expect(page).toHaveURL(/#qa-lab$/);
    await expect(page.getByRole("heading", { name: "Not just talk. Small experiments, real signals." })).toBeVisible();
    await expect(page.locator("#qa-lab")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1280);
  });
});
