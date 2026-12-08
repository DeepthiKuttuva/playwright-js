import {test} from '@playwright/test';
test('test using xpath', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('//input[@id="user-name"]').click();
    await page.locator('//input[@id="user-name"]').fill('standard_user');
    await page.close();
})
test('test using filter', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    await page.locator('li').filter({hasText:"Hyderabad"}).click();//it will click on the li element which has text as Hyderabad, if there are no li elements on the page which has text as Hyderabad, it will give error as element is not found

    await page.close();
})
test('test using parent and child locator', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    await page.locator('[class="sc-p6ayv6-2 GisMu"]').locator('[class="sc-1jg5yz-0 iZEAA"]').getByText('Hyderabad').click();//it will click on the child element which has class as sc-1jg5yz-0 iZEAA, if there are no child elements on the page which has class as sc-1jg5yz-0 iZEAA, it will give error as element is not found
    await page.close();})
test('test using const', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    const parentSelector =await page.locator('[class="sc-p6ayv6-2 GisMu"]');
    await parentSelector.locator('[class="sc-1jg5yz-0 iZEAA"]').getByText('Hyderabad').click();//it will click on the child element which has class as sc-1jg5yz-0 iZEAA, if there are no child elements on the page which has class as sc-1jg5yz-0 iZEAA, it will give error as element is not found
    await page.close();
})  
test('test using const othe way', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    const hyderabadSelector=await page.locator('[class="sc-p6ayv6-2 GisMu"]').locator('[class="sc-1jg5yz-0 iZEAA"]').getByText('Hyderabad');
    await hyderabadSelector.click();//it will click on the child element which has class as sc-1jg5yz-0 iZEAA, if there are no child elements on the page which has class as sc-1jg5yz-0 iZEAA, it will give error as element is not found
    await page.close();
})  
test.only('test using ul and pointing to kochi', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    await page.locator('ul').filter({hasText:'Hyderabad'}).getByText('Kochi').click();
})