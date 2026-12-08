import {test} from '@playwright/test';
test('testing webtable',async({page}) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    await page.pause();
    const webtable = await page.locator('#customers').getByRole('row');//there is something called table mentioned with id as customers, and we get that by role which is a row
    const value1 = await webtable.nth(1).locator('//td[1]').innerText();//(nth(1)) is used to get the first row of the table, and then we use locator //td[1] to get the first column of that row, and then we use innerText to get the text of that column
    console.log(value1);
    const value2 = await webtable.nth(1).locator('//td[2]').textContent();
    console.log(value2);
    const webtable1 = await page.locator('#customers').getByRole('row').nth(1).locator('//td[3]').textContent();
    console.log(webtable1);
    const webtable2 = await page.locator('#customers').getByRole('row').nth(1).locator('//td[3]').innerText();      
    console.log(webtable2);
    const webtable3  = await page.locator('#customers').getByRole('row').nth(2).locator('//td[1]').textContent();
    console.log(webtable3);
    const webtable4 = await page.locator('#customers').getByRole('row').nth(2).locator('//td[2]').innerText();
    console.log(webtable4);
    const webtable5 =await page.locator('#customers').getByRole('row').nth(2).locator('//td').first().textContent();//using first instead of index in td
    console.log(webtable5);
    await page.close();
})
test('testing webtable using allTextContents',async({page}) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    await page.pause();
    const webtable = await page.locator('#customers').getByRole('row').allTextContents();
    console.log(webtable); 
    await page.close();
})
test('testing webtable using for loop',async({page}) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    await page.pause();
    const webtable = await page.locator('#customers').getByRole('row'); 
    for(let i=0; i<await webtable.count(); i++){
     const value =await webtable.nth(i).locator('td').first().innerText();
     console.log(value);    
    }
})


test('testing webtable using for loop.cluade version', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/html_tables.asp');

  const rows = page.locator('#customers tr');// get all rows in the table, take the costumers along with tr, so that we can get the rows and then we can get the columns using td
  const count = await rows.count();            // count once, before the loop

  for (let i = 1; i < count; i++) {            // start at 1 to skip the header
    const company = await rows.nth(i).locator('//td[2]').innerText();
    console.log(company);
  }
});
test.skip('testing webtable using for loop2',async({page}) => {// not working
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    await page.pause();
    const webtable = await page.locator('#customers').getByRole('row'); 
    for(let i=0; i<await webtable.count(); i++){
     const value =await webtable.nth(i).locator('//td[2]').innerText();
     console.log(value);    
    }
})
