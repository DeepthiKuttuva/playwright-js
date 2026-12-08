import {test,expect} from '@playwright/test';
test('handle alerts',async({page}) => {
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   await page.pause();
   //dialog is a class which is used to handle the alerts, and we can use it to handle the alerts
   page.on('dialog',async(dialog) => {//page.on is very important here , then use dialog parameter
    console.log(dialog.message());
    console.log(dialog.type());
    await expect(dialog.message()).toBe('I am a JS Alert');
    await expect(dialog.type()).toBe('alert');
    await dialog.accept();
   })
   await page.getByText('Click for JS Alert').click();// initially saw an alert, later it directly clicked on Click for JS Alert, so we have to use page.on('dialog') to handle the alert
   
})
test('handle alerts with confirm',async({page}) => {
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   await page.pause();
   //dialog is a class which is used to handle the alerts, and we can use it to handle the alerts
   page.on('dialog',async(dialog) => {
    console.log(dialog.message());
    console.log(dialog.type());
    await expect(dialog.message()).toBe('I am a JS Confirm');
    await expect(dialog.type()).toBe('confirm');
    await dialog.accept();
   })
   await page.getByText('Click for JS Confirm').click();// initially saw an alert, later it directly clicked on Click for JS Alert, so we have to use page.on('dialog') to handle the alert
   
})
test('handle alerts with cancel',async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.pause();
    //dialog is a class which is used to handle the alerts, and we can use it to handle the alerts
    page.on('dialog', async(dialog) => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.dismiss()//to cancel the alert
        await expect(dialog.message()).toBe('I am a JS Confirm');
        await expect(dialog.type()).toBe('confirm');
    })
    await page.getByText('Click for JS Confirm').click();
})
test('handle alerts with prompt',async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.pause();
    //dialog handler
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        expect(dialog.message()).toBe('I am a JS prompt');
        expect(dialog.type()).toBe('prompt');
        await dialog.accept('Hello World');

    })
    await page.getByText('Click for JS Prompt').click();
    const resultText = await page.locator('#result').textContent();
    //const resultText = await expect(page.locator('#result')).toHaveText('You entered: Hello World'); //this gives undefined in console

    expect(resultText).toBe('You entered: Hello World');// toBe() doesn't require await,toHaveContext() requires await, toHaveText() requires await
    console.log(resultText);

})