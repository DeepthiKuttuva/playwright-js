// code is copied from codegen, in terminal npx playwright codegen is given, browser is opened as well playwright inspector is also opened, we just have to perform actions on browser and copy the code from playwright inspector,
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('deepthi');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('deep123');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});