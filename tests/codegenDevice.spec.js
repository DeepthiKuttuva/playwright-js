//npx playwright codegen --device "iPhone 11" in terminal is given, a playwright inspector and browser is opened and as usual we performed operations, it is recorded on the playwright inspector
// it is then copied to vs file 
import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 11'],
});

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('deepthi');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('deep123`');
  await page.locator('[data-test="password"]').press('Tab');
  await page.locator('[data-test="login-button"]').click();
});