import { expect, test } from "@playwright/test";

test.describe("Header navigation tabs", () => {
  test("Use every header tab through the mobile menu", async ({ page }) => {
    // Load the homepage at a 390px-wide viewport.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open menu" });
    await expect(menuButton).toBeVisible();

    // Activate the "Open menu" button.
    await menuButton.click();
    const mobileMenu = page.getByTestId("mobile-menu");
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await expect(mobileMenu.getByRole("link", { name: "About", exact: true })).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "Skills", exact: true })).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "Experience", exact: true })).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "Projects", exact: true })).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "QA Lab", exact: true })).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "Contact", exact: true })).toBeVisible();

    // Activate each mobile menu link one at a time in fresh page states: About, Skills, Experience, Projects, QA Lab, and Contact.
    const tabs = [
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["QA Lab", "#qa-lab"],
      ["Contact", "#contact"],
    ] as const;
    for (const [name, hash] of tabs) {
      await page.goto("/");
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.getByTestId("mobile-menu").getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${hash}$`));
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }

    // Reopen the mobile menu and press Escape.
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  });
});
