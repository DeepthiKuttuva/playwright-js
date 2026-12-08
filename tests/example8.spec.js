import {test} from '@playwright/test';
test('testing login', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name:'Login'}).click();
    await page.close();
    })
test('testing login salesforce', async({page}) => {
    await page.goto('https://www.salesforce.com/uk/sales/free-trial/ee/');
    await page.getByRole('textbox', {name: 'First name'}).fill('Deepthi');
    await page.getByRole('textbox', {name:'Last name'}).fill('Kuttuva');

    await page.close();

})    
test('testing login by label', async({page}) => {
    await page.goto('https://www.salesforce.com/uk/sales/free-trial/ee/');
    await page.getByLabel('First name').fill('Deepthi');// here both label and role are used to identify the element, but label is used to identify the element by its label and role is used to identify the element by its role, both are used to identify the element and perform actions on them
    await page.getByLabel('Last name').fill('Kuttuva');
    await page.close();
})
test('identify test by text', async({page}) => {
    await page.goto('https://www.salesforce.com/uk/sales/free-trial/ee/');
    await page.getByLabel('First name').fill('Deepthi');
    await page.getByRole('textbox', {name:'Last name'}).fill('Kuttuva');
    await page.getByRole('textbox', {name: 'Company'}).fill('Deepthi');
    await page.getByLabel('Job title').fill('QA');
    await page.getByText('Start my free trial').click();//getByText is used when div,p,span is present
})
test('identify by title',async({page}) => {
    await page.goto("https://jqueryui.com/tooltip/");
    await page.getByTitle('jQuery UI').first().click();//getByTitle is used when title is present in the element, it is used to identify the element by its title and perform actions on them
})
test('identify by alt', async({page}) => {
    await page.goto('https://www.bing.com/');
    await page.getByAltText('© Manoli Figetakis/Getty Images').click //getByAltText is used when alt text is present in the element, it is used to identify the element by its alt text and perform actions on them
})
test.only('identify by testID', async({page}) => {
    await page.goto('https://www.emirates.com/in/english/book/?utm_source');
    //await page.getByPlaceholder('What needs to be done?').
    await page.getByTestId('combobox_Departure airport').click();//getByTestId is used when test id is present in the element, it is used to identify the element by its test id and perform actions on them
    await page.close();
})