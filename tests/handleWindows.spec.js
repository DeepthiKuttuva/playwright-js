import{test,expect,chromium} from '@playwright/test';
// here we are ignoring the normal way of page fixture, You call chromium.launch(), newContext(), and newPage() yourself, and close all three yourself, in that order: page, context, browser.
test('handle windows',async({}) => { // we are not using here page, so we can use empty curly braces, we are declaring it after context
    const browser = await chromium.launch(); //launch the browser
    const context = await browser.newContext();//create profile on that browser
    const page = await context.newPage();//tab which you are opening on that profile
    await page.goto('https://www.amazon.com');
    await page.pause(); 
    await page.close();
    await context.close();
    await browser.close();
})
test('handle windows with 2 tabs',async({}) => { // we are not using here page, so we can use empty curly braces, we are declaring it after context
    //here two tabs are opened in the same profile, so we can use the same context, and we can use the same browser
    const browser = await chromium.launch(); //launch the browser
    const context = await browser.newContext();//create profile on that browser
    const page1 = await context.newPage();//tab which you are opening on that profile
    const page2 = await context.newPage();//tab which you are opening on that profile
    await page1.goto('https://www.amazon.com');
    await page2.goto('https://www.saucedemo.com');
    await page1.pause(); 
    await page1.close();
    await page2.close();
    await context.close();
    await browser.close();
})
test('handle windows and openig a new tab',async({}) => { // we are not using here page, so we can use empty curly braces, we are declaring it after context
    const browser = await chromium.launch(); //launch the browser
    const context = await browser.newContext();//create profile on that browser
    const page = await context.newPage();//tab which you are opening on that profile
    await page.goto('https://www.hdfc.com');
    await page.pause(); 
    const pagePromise = context.waitForEvent('page');//wait for the new page to open, this is used when we click on a link and it opens a new tab, so we have to wait for that new tab to open
    await page.getByText('Blogs').first().click();
    const newPage =await pagePromise;//wait for the new page to open, this is used when we click on a link and it opens a new tab, so we have to wait for that new tab to open
    await newPage.locator('#close-disclaimer').click();
    await newPage.close();
    await page.close();
    await context.close();
    await browser.close();
})