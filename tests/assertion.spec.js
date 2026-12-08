import {test,expect} from '@playwright/test';
test('assertion testing',async({page}) => {
    const input =10;
    expect(input).toEqual(11); //hard assertion. it will fail at this step , will not open browser
    await page.goto('https://www.saucedemo.com');
    
})
test('soft assertion testing',async({page}) => {
    const input =10;
    expect.soft(input).toEqual(11); //soft assertion, browser will open , later it will point the assertion error
    await page.goto('https://www.saucedemo.com');
    
})
test('assertion with locator',async({page}) => {
     await page.goto('https://www.saucedemo.com');
     const loginLocator = await page.locator('[data-test="login-button"]');
     await expect(loginLocator).toHaveText('see');//default locator based assertion waits for 5s
})
test('url assertion',async({page}) => {
    await page.goto('https://www.saucedemo.com')
    await expect(page).toHaveURL('saucedemo.com/');//if only saucedemo.com is given, it will fail. so give the full url
})
test('title assertion',async({page}) => {
    await page.goto('https://www.saucedemo.com');
    await expect(page).toHaveTitle('Swag Labs');
})
test('username assertion',async({page}) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]');
    // await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="username]')).toBeDisabled();//it is enabled , so it failed
    })
test('using const', async({page}) => {
    await page.goto("https://www.saucedemo.com");
    const userNameFilter = await page.locator('[data-test="username"]');
    await expect(userNameFilter).toBeVisible(); // locator is visible
    await expect(userNameFilter).toHaveCount(1);
    await expect(userNameFilter).toHaveAttribute('placeholder','Username');
    const loginLocator = await page.locator('[data-test="login-button"]');
    await expect(loginLocator).toHaveText('Login');
    await expect(loginLocator).not.toHaveText('Deepthi')// this will pass the text doesn't have deep
    await page.close();
})    