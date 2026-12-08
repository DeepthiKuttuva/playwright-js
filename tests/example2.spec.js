// @js-check-- checking test only
import { test, expect } from '@playwright/test';

//test.only('has title', async ({ page }) => { --> this is for only running this test and skipping the other tests in the file
test('has title', async ({ page }) => {  
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
