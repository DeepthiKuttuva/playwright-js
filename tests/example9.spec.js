import {test} from '@playwright/test';
test('testing with css', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    //await page.locator('css=img:visible').first().click();//give css= not css-, it will give timeout error
   // await page.locator('css=img:visible').nth(3).click();//it will click on the 4th visible image on the page, if there are no visible images on the page, it will give error as element is not found
   // await page.locator('css=div:visible').locator('p:has-text("  hyderabad")').click();//it will click on the first visible div on the page which has text as Hyderabad, if there are no visible divs on the page which has text as Hyderabad, it will give error as element is not found
    // has-text() will identify even if text has lowercase and uppercase letters as well as spaces, it will identify the element which has text as Hyderabad, if there are no visible divs on the page which has text as Hyderabad, it will give error as element is not found
    
    //await page.locator('css=div:visible').locator('p:text-is("Hyderabad ")').click();// text-is() will identify only if text is exactly same as Hyderabad,even with spaces it is identified but not lowercase, it will identify the element which has text as Hyderabad, if there are no visible divs on the page which has text as Hyderabad, it will give error as element is not found
  //  await page.locator('css=div:visible').locator('p:text("Hyder")').click(); //using text() will identify even if text has lowercase and uppercase letters as well as spaces, it will identify the element which has text as Hyderabad, if there are no visible divs on the page which has text as Hyderabad, it will give error as element is not found
  //  await page.locator('css=div:visible').locator(':is(p:has-text("hyderabad "))').click(); //using is() will identify even if text has lowercase and uppercase letters as well as spaces, it will identify the element which has text as Hyderabad, if there are no visible divs on the page which has text as Hyderabad, it will give error as element is not found
    await page.locator('li:has(p)').first().click();//it will click on the first li element which has p element, if there are no li elements on the page which has p element, it will give error as element is not found
    /**css-img:visible is a css selector which is used to locate the visible image on the page and perform actions on it, it will click on the first visible image on the page, if there are multiple images on the page, it will click on the first visible image on the page, if there are no visible images on the page, it will give error as element is not found
    first()--> it will identify first element
    last()--> it will identify last element
    nth()--> it will identify nth element, we have to pass the index of the element as parameter, index starts from 0
    visible()--> it will identify visible element
    hidden()--> it will identify hidden element
    has-text()--> it will identify element which has text, we have to pass the text as parameter
    0th--> first element 
    1st--> second element
    99th--> 100th element

    */
    await page.close();
})