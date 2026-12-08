import {test,expect} from '@playwright/test';
test('handle checkbox', async({page}) => {
    await page.goto('https://www.bing.com/account/general?ru');
    //await page.pause();
    await page.locator('#enAS').uncheck(); //as it is already checked, we have to use uncheck 
    await page.getByLabel('See search suggestions as you type').check();//check is used to check that box
    await page.getByRole('checkbox', {name: 'See search suggestions as you type'}).uncheck(); //as it is checkout, for getByRole we have to specify checkbox not textbox, else it will fail, we have to use uncheck , tried with getByRole
    await page.close();
})
test('handle multiple checkboxes', async({page}) => {
    await page.goto('https://www.bing.com/account/general?ru');
    await page.pause();   
    
    const checkboxes = await page.getByRole('checkbox');
    //selecting all the checkboxes.so we use for loop
    for(const checkbox of await checkboxes.all()){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();

    }
    await page.close();
})
test.only('handle checkboxes using for loop', async({page}) => {
    await page.goto('https://www.bing.com/account/general?ru');
    await page.pause();
    const checkboxes = await page.getByRole('checkbox');
    for(const checkbox of await checkboxes.all()){ //selecting all the checkboxes
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.check('#enAS');// check the 'See search suggestions as you type' checkbox, here we are using check method first then the locator
    await page.close();
})