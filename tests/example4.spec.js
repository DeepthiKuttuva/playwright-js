import {test} from '@playwright/test';
test('My first test',async ({page}) => {
await page.goto('https.saucedemo.com');

/*
my goto command is returing a promise
if there is a promise it is mandatory to have async and await keywords in the function
if await is used , it will wait for the promise to resolve and then move to the next line of code and it is 
mandatory to define function as async function
*/
// By ID
page.locator('#user-name');
//By tagname
page.locator('input');
//By class name
page.locator('.input_error');
page.locator('.form_input');
//By attribute
page.locator('[placeholder="Username"]');
page.locator('[class="input_error form_input"]');
//multiple attributes
page.locator('#user-name.form_input[placeholder="Username"]');
//By text
page.locator(':text("Log")'); // partial text for login button
page.locator(':has-text("Log")'); // has text for login button
page.locator(':text-is("Login")'); // exact text for login button
})