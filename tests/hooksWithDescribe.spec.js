import {test,expect} from '@playwright/test';
test.describe('login with saucedemo', () =>{

test.beforeEach(async({page}) => {
    await page.goto('https://www.saucedemo.com/');
});
test.afterEach(async ({page}) => {
    await page.close();
});
test('test with valid credentials', async({page}) => {
    
    await page.locator('[data-test="username"]').fill('standard_user');  
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    //await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test('test with invalid username', async({page}) => {
    
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test('test with invalid password', async({page}) => {
    
    await page.locator('[data-test="username"]').fill('standard_user');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
test('test with invalid crendials', async({page}) => {
    
    await page.locator('[data-test="username"]').fill('deep');  
    await page.locator('[data-test="password"]').fill('test');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();


})
})