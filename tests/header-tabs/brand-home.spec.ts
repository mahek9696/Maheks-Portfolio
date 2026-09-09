import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the page top with the header brand link", async ({ page }) => {
    // Open the portfolio homepage at http://127.0.0.1:3000 and confirm the header is visible.
    await page.goto("/");
    const brand = page.getByRole("link", { name: "QA / YOUR NAME" });
    await expect(brand).toBeVisible();
    await expect(brand).toHaveAttribute("href", "#top");

    // Click the "QA / YOUR NAME" brand link.
    await brand.click();
    await expect(page).toHaveURL(/#top$/);
    await expect(page.getByRole("heading", { name: "Quality is not a phase. It's the product." })).toBeVisible();
  });
});
