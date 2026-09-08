import { expect, test } from "@playwright/test";

test("homepage supports the core portfolio journey", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/QA Engineer \/ SDET/);
  await expect(page.getByRole("heading", { name: "Quality is not a phase. It's the product." })).toBeVisible();

  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.locator("#projects").getByRole("button", { name: "API", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Contract check API suite" })).toBeVisible();
  await expect(page.locator("#projects article")).toHaveCount(1);

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("main")).toHaveClass(/dark/);
});

test("mobile navigation opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByTestId("mobile-menu").getByRole("link", { name: "QA Lab", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByTestId("mobile-menu")).toBeHidden();
});

test("mobile layout has no horizontal overflow and supports reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Quality is not a phase. It's the product." })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
