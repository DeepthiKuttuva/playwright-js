import{test,expect} from '@playwright/test';
test('handle auto suggestion',async({page}) => {
   await page.goto('https://www.bing.com/');
   await page.pause();
   //await page.getByplaceholder('Search the web').fill('playwright'); with getByPlaceholder it doesnt work, so we have to use locator
   //await page.getByRole('combobox').fill('playwright');// as it has only one textbox, heregetbyRole initially we tried with textbox, it didnt work now we tried with combobox
   await page.locator('#sb_form_q').fill('playwright');
   await page.pause();
   await page.waitForTimeout(5000);
//    const values = await page.locator('//div[@class="sa_tm sa_mlti_line"]').allTextContents();// either do this or use a for loop like below
//    console.log(values);
    const values = await page.locator('//div[@class="sa_tm sa_mlti_line"]');
    for(const value of await values.all()){
         console.log(await value.textContent());
   }
   await page.close();
   //const autosuggestion = await page.getByRole('listbox', { name: 'Search suggestions' }).getByRole('option');      
})