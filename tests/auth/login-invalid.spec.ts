import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Login - Invalid Credentials
 *
 * Validates negative paths: wrong credentials, empty fields, and
 * confirms appropriate error messaging is shown to the user.
 */
test.describe('Login - Invalid Credentials', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows error message for invalid username and password', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.invalid.username);
    await page.locator('[data-test="password"]').fill(users.invalid.password);
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match');
  });

  test('shows error when username field is empty', async ({ page }) => {
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username is required');
  });

  test('shows error when password field is empty', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.standard.username);
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Password is required');
  });

  test('stays on login page after failed attempt', async ({ page }) => {
    await page.locator('[data-test="username"]').fill(users.invalid.username);
    await page.locator('[data-test="password"]').fill(users.invalid.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).not.toHaveURL(/.*inventory\.html/);
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});
