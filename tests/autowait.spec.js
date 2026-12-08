import {test,expect} from '@playwright/test';
test('test autowait', async({page}) => {
    await page.goto('http://www.uitestingplayground.com/ajax');
    await page.locator('#ajaxButton').click();//(passed because wait time in comfig file we gave 50000s)
    await page.locator('.bg-success').click();
})
test('test autowait1', async({page}) => {
    await page.goto('http://www.uitestingplayground.com/ajax');
    await page.locator('#ajaxButton').click();//(passed because wait time in comfig file we gave 50000s)
    await page.waitForSelector('.bg-success'); // most of the locators will have autowait
    await page.locator('.bg-success').click();
})
test('test autowait2', async({page}) => {
    await page.goto('http://www.uitestingplayground.com/ajax');
    await page.locator('#ajaxButton').click();//(passed because wait time in comfig file we gave 50000s)
    await page.waitForSelector('.bg-success'); // most of the locators will have autowait
    await page.locator('.bg-success').click();
    const val = await page.locator('.bg-success').textContent();
    const val1 = await page.locator('.bg-success').allTextContents();
    console.log(val);
    console.log(val1);
})
test('test autowait3', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');  
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL('https://www.saucedemo.com/inventory.html');
    await page.waitForURL('https://www.saucedemo.com/deep.html');//it waits for whatever time is mentioned in config file

    await page.close();
})
test('test autowait4', async({page}) => {
    test.setTimeout(120000);
    test.slow();
    await page.goto('http://www.uitestingplayground.com/ajax');
    await page.locator('#ajaxButton').click();//(passed because wait time in comfig file we gave 50000s)
    // most of the locators will have autowait
   // await page.locator('.bg-success').waitFor({state: 'visible'});
   // await page.locator('.bg-success').click();
    await page.locator('.bg-success').click({timeout: 20000});
    await expect(page.locator('.bg-success')).toHaveText('Data loaded with AJAX get request.');
    await page.close();
})