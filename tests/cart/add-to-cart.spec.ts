import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Add to Cart
 *
 * Validates that products can be added to the cart, the badge updates
 * correctly, and the cart page reflects the selected items.
 */
test.describe('Add to Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();
  });

  test('adds a single product to the cart and shows badge count of 1', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText('1');
  });

  test('adds multiple products and badge count reflects total', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
  });

  test('add-to-cart button changes to remove after clicking', async ({ page }) => {
    const product = page.locator('.inventory_item').first();
    await product.locator('button:has-text("Add to cart")').click();

    await expect(product.locator('button:has-text("Remove")')).toBeVisible();
    await expect(product.locator('button:has-text("Add to cart")')).not.toBeVisible();
  });

  test('cart page displays added items correctly', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('.shopping_cart_link').click();

    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');
  });
});
