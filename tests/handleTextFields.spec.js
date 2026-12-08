
import {test,expect} from '@playwright/test';
test('handle text field', async({page}) => {
    await page.goto("https://www.saucedemo.com");
    await page.locator('#user-name').fill("deep"); //using id 
    await page.locator('#user-name').clear();
    console.log("username is typed and cleared using id")
    await page.getByRole('textbox', {name:'Username'}).fill('deep');// using inbuilt locators
    await page.getByRole('textbox',{name: 'Username'}).clear();
    console.log("username is typed and cleared using inbuilt locators");
    await page.getByRole('textbox').first().fill('deep');//if we dont specify first then it was having two texbox and failing
    console.log("using first here");
    // await page.getByRole('textbox').second().fill('test123');
    // console.log("using second");
    //second() is not recognized better to use await page.getByRole('textbox', {name:'Username'}).fill('deep')
    const val = await page.getByRole('textbox',{name: 'Username'}).inputValue('deep');
    console.log(val);
})
test('handle text field with assertion',async({page}) => {
    await page.goto('https://www.saucedemo.com');
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#user-name')).toBeEnabled();
    await expect(page.locator('#user-name')).toBeEditable();
    await expect(page.locator('#user-name')).toBeEmpty();
    await page.getByRole('textbox', {name:'Username'}).fill('deep');
    console.log("deep is entered");
    await page.close();
})