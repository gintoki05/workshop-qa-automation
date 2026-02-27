// Contoh minimal Playwright test untuk sandbox workshop.
// Fokus: locator semantik, assertion web-first, dan test yang independen.

import { test, expect } from "@playwright/test";

test.describe("Playground QA - Login", () => {
  test("should open login page", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL(/saucedemo/);
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("should show error when username is empty", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator('[data-test="error"]')).toContainText("Username is required");
  });
});
