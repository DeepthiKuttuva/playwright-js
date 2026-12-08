import {test} from '@playwright/test';
//identify object using label and perform actions on them, getByLabel is mostly used when it is a form and we have to fill the form and submit the form, getByLabel is used to identify the input fields in the form and perform actions on them
test('testing using label', async ({page}) => {
await page.goto ('https://www.salesforce.com/products/free-trial/developer');
await page.getByLabel('First name').fill('Deepthi');
await page.getByLabel('Last name').fill('Kuttuva');
await page.getByLabel('Job title').fill('QA');
await page.close();
})