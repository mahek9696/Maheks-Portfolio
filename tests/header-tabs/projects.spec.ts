import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the Projects section", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "Projects" link.
    await page.goto("/");
    const projects = page.getByRole("link", { name: "Projects", exact: true });
    await expect(projects).toBeVisible();
    await expect(projects).toHaveAttribute("href", "#projects");

    // Click the "Projects" header tab.
    await projects.click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.getByRole("heading", { name: "Proof beats promises." })).toBeVisible();
    await expect(page.locator("#projects").getByRole("button", { name: "All", exact: true })).toBeVisible();
  });
});
