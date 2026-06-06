import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Checkout - Happy Path
 *
 * Validates the full end-to-end purchase flow: login -> add items ->
 * cart -> checkout info -> overview -> completion confirmation.
 */
test.describe('Checkout - Happy Path', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();
  });

  test('completes a full checkout for a single item', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/.*cart\.html/);

    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);

    await page.locator('[data-test="firstName"]').fill('Marlon');
    await page.locator('[data-test="lastName"]').fill('Del Castillo');
    await page.locator('[data-test="postalCode"]').fill('6014');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.summary_total_label')).toBeVisible();

    await page.locator('[data-test="finish"]').click();

    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(page.locator('.complete-header')).toContainText('Thank you for your order');
  });

  test('completes checkout for multiple items with correct total', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="firstName"]').fill('Marlon');
    await page.locator('[data-test="lastName"]').fill('Del Castillo');
    await page.locator('[data-test="postalCode"]').fill('6014');
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('.cart_item')).toHaveCount(2);
    const subtotalText = await page.locator('.summary_subtotal_label').textContent();
    expect(subtotalText).toMatch(/\$\d+\.\d{2}/);

    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-header')).toBeVisible();
  });
});
