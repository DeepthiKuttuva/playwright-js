import {test} from'@playwright/test';
// usimg playwright inbuilt selectors to locate the elements and perform actions on them
test('login test', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox',{ name:'Password'}).fill('secret_sauce');
    await page.getByRole('button',{ name:'Login'}).click();
    await page.close();
})