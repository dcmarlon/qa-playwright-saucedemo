import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Login - Valid User
 *
 * Validates that standard users can successfully authenticate and reach
 * the products page with the expected UI state.
 */
test.describe('Login - Valid User', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('logs in successfully with standard_user credentials', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('displays shopping cart icon after successful login', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('.shopping_cart_link')).toBeVisible();
  });

  test('displays menu button after successful login', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('#react-burger-menu-btn')).toBeVisible();
  });
});
