import { test, expect } from '@playwright/test';
import users from '../../fixtures/users.json';

/**
 * Test suite: Login - Locked Out User
 *
 * Validates that accounts flagged as locked are prevented from
 * authenticating, with a clear user-facing error.
 */
test.describe('Login - Locked Out User', () => {
  test('prevents locked_out_user from logging in', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(users.lockedOut.username);
    await page.locator('[data-test="password"]').fill(users.lockedOut.password);
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('locked out');
    await expect(page).not.toHaveURL(/.*inventory\.html/);
  });
});
