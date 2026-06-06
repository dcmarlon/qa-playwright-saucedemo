import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Product Listing
 *
 * Validates the inventory page renders the expected catalog of products
 * with the required UI elements (name, price, image, add-to-cart button).
 */
test.describe('Product Listing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('displays exactly 6 products on the inventory page', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('each product has a name, price, and add-to-cart button', async ({ page }) => {
    const items = page.locator('.inventory_item');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      await expect(item.locator('.inventory_item_name')).toBeVisible();
      await expect(item.locator('.inventory_item_price')).toBeVisible();
      await expect(item.locator('button:has-text("Add to cart")')).toBeVisible();
    }
  });

  test('all product prices follow the expected $X.XX format', async ({ page }) => {
    const prices = page.locator('.inventory_item_price');
    const count = await prices.count();

    for (let i = 0; i < count; i++) {
      const priceText = await prices.nth(i).textContent();
      expect(priceText).toMatch(/^\$\d+\.\d{2}$/);
    }
  });
});
