import {test} from '@playwright/test';
test('test to capture screenshot', async({page}) => {
    await page.goto('https://www.flipkart.com/');
    await page.screenshot({path: 'tests/images/screenshot.png'});
    // this will capture the screenshot of the page and save it in the specified path, but it will override the existing screenshot if it is already present in the specified path
    await page.close();
})
test('test to capture screenshot with date', async({page}) => {
    await page.goto('https://www.flipkart.com/');
    await page.screenshot({path: 'tests/images/screenshot_' + Date.now() +'.png'});
    // this will capture the screenshot of the page with the date and time in the name of the screenshot, so that it will not override the existing screenshot if it is already present in the specified path
    await page.close();
})
test('test to capture screenshot with full page', async({page}) => {
    await page.goto('https://www.flipkart.com/');
    await page.screenshot({path: 'tests/images/screenshot_' + Date.now() +'.png', fullPage: true});
    // this will capture the screenshot of the page with the date and time in the name of the screenshot, so that it will not override the existing screenshot if it is already present in the specified path
    await page.close();
})
test.only('test to capture screenshot with textbox', async({page}) => {
    await page.goto('https://www.amazon.com/');
    await page.waitForTimeout(5000);
    await page.locator('#twotabsearchtextbox').screenshot({path: 'tests/images/screenshot_' + Date.now() + ('.png')});
    await page.close();
})