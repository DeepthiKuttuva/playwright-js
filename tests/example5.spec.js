import {test} from '@playwright/test';
test('login test', async ({page}) => {
await page.goto ('https://www.saucedemo.com/');
await page.pause();//this is to pause the test execution and it will open the playwright inspector and we can see the test execution in the browser and we can also see the elements in the browser and we can also see the console logs in the browser
await page.locator('#user-name').fill('standard_user');//await needs to be included as fill and click returns a promise and if await is not used, it will not wait for the promise to resolve and move to the next line of code and it will give error as element is not found
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
});