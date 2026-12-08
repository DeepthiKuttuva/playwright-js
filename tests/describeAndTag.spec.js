import {test,expect} from '@playwright/test';
//grouping the tests, and for that we use describe keyword
test.describe('login test with saucedemo', {tag:['@reg1', '@smoke1']}, () => {

    test('test1', async({page}) => {
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test2',async({page}) => {
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test3', async({page}) => {
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test4', async({page}) => {
      test.slow();  
      await page.goto('https://www.saucedemo.com/');
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
      
    })

})