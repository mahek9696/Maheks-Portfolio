import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the About section", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "About" link.
    await page.goto("/");
    const about = page.getByRole("link", { name: "About", exact: true });
    await expect(about).toBeVisible();
    await expect(about).toHaveAttribute("href", "#about");

    // Click the "About" header tab.
    await about.click();
    await expect(page).toHaveURL(/#about$/);
    await expect(page.getByRole("heading", { name: "A tester who thinks in systems, not just screens." })).toBeVisible();
  });
});
