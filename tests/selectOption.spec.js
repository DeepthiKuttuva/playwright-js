import {test,expect} from '@playwright/test';
//identify object using label and perform actions on them, getByLabel is mostly used when it is a form and we have to fill the form and submit the form, getByLabel is used to identify the input fields in the form and perform actions on them
test('testing using label', async ({page}) => {
await page.goto ('https://www.salesforce.com/products/free-trial/developer');
await page.pause();
await page.getByLabel('Country/region').selectOption('Algeria');
await page.getByRole('combobox').first().selectOption('Australia'); //for getByRole inbuilt filter, we have selectOption
//for xpath, as it in shadow roor we could not locate
await page.locator('select[name="country"]').selectOption('Angola');
await page.locator('select[name="country"]').selectOption({index:2});// index with css
await page.locator('select[name="country"]').selectOption({value:'BS'});// usmg value with css
await page.close();
})
test('handle dropdown', async ({page}) => {
await page.goto ('https://www.salesforce.com/products/free-trial/developer');
await page.pause();
const countryOptions = await page.getByLabel('Country/region').getByRole('option').allTextContents();//used the built in locators only not scc, used getByRole and getByLabel
console.log(countryOptions);
console.log(countryOptions.length);
// await expect(countryOptions.length).toBe(197); it has to be the exact number, otherwise it will fail
await page.close();
})
test.only('handle dropdown with for loop', async ({page}) => {
await page.goto ('https://www.salesforce.com/products/free-trial/developer');
await page.pause();
const countryOptions = await page.getByLabel('Country/region').getByRole('option');

for(const value of await countryOptions.allTextContents()){
    console.log(value);
    console.log(value.length); // gives the length of each option

}
await expect(countryOptions).toHaveCount(245);
console.log(countryOptions.length);  // gives the total number of options
await page.close();
})
test('test handle without select option', async ({page}) => {
    await page.goto ('https://getbootstrap.com/docs/5.3/components/dropdowns/');
    await page.pause();
    // Test logic here
    await page.getByText('Dropdown button').first().click();
    await page.getByText('Another action').first().click();
    await page.close();
})