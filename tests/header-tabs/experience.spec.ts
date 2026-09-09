import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the Experience section", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "Experience" link.
    await page.goto("/");
    const experience = page.getByRole("link", { name: "Experience", exact: true });
    await expect(experience).toBeVisible();
    await expect(experience).toHaveAttribute("href", "#experience");

    // Click the "Experience" header tab.
    await experience.click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.getByRole("heading", { name: "Your next chapter, documented honestly." })).toBeVisible();
    await expect(page.getByRole("navigation")).toBeVisible();
  });
});
