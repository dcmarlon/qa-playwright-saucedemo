import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Checkout - Form Validation
 *
 * Validates the checkout information form blocks submission when
 * required fields are missing, with appropriate error messages.
 */
test.describe('Checkout - Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('shows error when first name is missing', async ({ page }) => {
    await page.locator('[data-test="lastName"]').fill('Del Castillo');
    await page.locator('[data-test="postalCode"]').fill('6014');
    await page.locator('[data-test="continue"]').click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('First Name is required');
  });

  test('shows error when last name is missing', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('Marlon');
    await page.locator('[data-test="postalCode"]').fill('6014');
    await page.locator('[data-test="continue"]').click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Last Name is required');
  });

  test('shows error when postal code is missing', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('Marlon');
    await page.locator('[data-test="lastName"]').fill('Del Castillo');
    await page.locator('[data-test="continue"]').click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Postal Code is required');
  });

  test('cancel button returns user to cart page', async ({ page }) => {
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/.*cart\.html/);
  });
});
