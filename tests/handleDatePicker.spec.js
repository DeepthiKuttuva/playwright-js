import {test} from '@playwright/test';
test('pick up a date from calender' , async({page}) => {
    await page.goto('https://jqueryui.com/datepicker/')
    await page.pause();
    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#datepicker').click();
    await frame1.getByText('3').first().click();
    await page.close();

})
test('pick up a date from next month from calender' , async({page}) => {
    await page.goto('https://jqueryui.com/datepicker/')
    await page.pause();
    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#datepicker').click();
    await frame1.locator('.ui-datepicker-next.ui-corner-all').click();
    await frame1.getByText('3').first().click();
    await page.close();

})
test('pick up a date from previous month from calender' , async({page}) => {
    await page.goto('https://jqueryui.com/datepicker/')
    await page.pause();
    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#datepicker').click();
    await frame1.locator('.ui-datepicker-prev.ui-corner-all').click();
    await frame1.getByText('3').first().click();
    await page.close();

})
test.only('pick up a next date after today from calender without hardcoding' , async({page}) => {
    await page.goto('https://jqueryui.com/datepicker/')
    await page.pause();
    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#datepicker').click();
    await frame1.locator('//td[@class=" ui-datepicker-days-cell-over  ui-datepicker-today"]//following::td[@class=" ui-datepicker-week-end "]').first().click()
   // today's date was december 3 , with that xpath provided, it picked up december 5 ,ot 4

    await page.close();

})