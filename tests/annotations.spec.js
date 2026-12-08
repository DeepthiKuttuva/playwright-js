import {test,expect} from '@playwright/test';
test.skip('annotations', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test.fail('annotations1', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test.fixme('annotations2', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test('annotations3', async({page}) => {
    test.slow();
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})