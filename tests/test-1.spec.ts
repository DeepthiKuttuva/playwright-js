import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.locator('[data-test="username"]').fill('D');
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.locator('[data-test="username"]').fill('Deepthi');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('12345');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="username"]').click();
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});