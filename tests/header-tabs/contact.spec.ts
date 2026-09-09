import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Navigate to the Contact section from the header", async ({ page }) => {
    // Load the homepage in a fresh browser context and locate the header "Contact" link.
    await page.goto("/");
    const contact = page.getByRole("link", { name: "Contact", exact: true });
    await expect(contact).toBeVisible();
    await expect(contact).toHaveAttribute("href", "#contact");

    // Click the "Contact" header tab.
    await contact.click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole("heading", { name: "Let's build quality into every release." })).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();
  });
});
