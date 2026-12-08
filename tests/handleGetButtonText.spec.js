import {test} from '@playwright/test';
test('handle button or capture any text', async({page}) => {
 await page.goto('https://in.bookmyshow.com/');
 const val = await page.getByText('Hyderabad').allTextContents();
 console.log(val);
 const val1 = await page.getByText('Hyderabad').first().textContent();
 console.log(val1);
 const val2= await page.locator('.sc-1jg5yz-4 cVsVcL').allTextContents();
 console.log(val2);
 const val3= await page.locator('//p[@class="sc-1jg5yz-4 cVsVcL"]').allTextContents();
 console.log(val3);
})