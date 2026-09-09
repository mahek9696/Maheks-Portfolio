import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Verify supporting header controls alongside the tabs", async ({ page }) => {
    // Load the homepage in a fresh browser context and inspect the header controls.
    await page.goto("/");
    const themeToggle = page.getByRole("button", { name: "Toggle color theme" });
    const letsTalk = page.getByRole("link", { name: "Let's talk", exact: true });
    await expect(themeToggle).toBeVisible();
    await expect(letsTalk).toHaveAttribute("href", "#contact");

    // Activate the "Let's talk" header action.
    await letsTalk.click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole("heading", { name: "Let's build quality into every release." })).toBeVisible();

    // Activate the "Toggle color theme" control.
    await themeToggle.click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(themeToggle).toBeVisible();
    await expect(page.getByRole("navigation")).toBeVisible();
  });
});
