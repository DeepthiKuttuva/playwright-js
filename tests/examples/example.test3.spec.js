import{test,expect,chromium} from '@playwright/test';
// here we are ignoring the normal way of page fixture, You call chromium.launch(), newContext(), and newPage() yourself, and close all three yourself, in that order: page, context, browser.
test('handle windows',async({}) => { // we are not using here page, so we can use empty curly braces, we are declaring it after context
    const browser = await chromium.launch(); //launch the browser
    const context = await browser.newContext();//create profile on that browser
    const page = await context.newPage();//tab which you are opening on that profile
    await page.goto('https://www.amazon.com');
    await page.close();
    await context.close();
    await browser.close();
})
