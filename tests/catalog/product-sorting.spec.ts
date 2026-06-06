import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Product Sorting
 *
 * Validates the sorting dropdown reorders products correctly across
 * all four sort modes (name A-Z, name Z-A, price low-high, price high-low).
 */
test.describe('Product Sorting', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();
  });

  test('sorts products by name A to Z (default)', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('az');

    const names = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('sorts products by name Z to A', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    const names = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('sorts products by price low to high', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorts products by price high to low', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });
});
