import {test,expect} from '@playwright/test';
test('Mouse Click Test', async ({ page }) => {
//   await page.goto('https://example.com');
//   await page.getByText('Learn more').click();
  await page.pause();
  await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick');
  await page.locator('//button[text()="Double-click me"]').dblclick();
  await page.close();
});

test('Mouse Click Test with iframe', async ({ page }) => {
  await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick');

  const frame = page.frameLocator('#iframeResult');

  await frame.getByRole('button', { name: 'Double-click me' }).dblclick();

  await expect(frame.locator('#demo')).toHaveText('Hello World');
//   await frame.getByRole('button', {name: 'Double-click me'}).rightClick();
});
test('Mouse Click Test with iframe with right click', async ({ page }) => {
  await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick');

  const frame = page.frameLocator('#iframeResult');

  await frame.getByRole('button', {name: 'Double-click me'}).click({button: 'right'});

 // await expect(frame.locator('#demo')).toHaveText('Hello World');
//   await frame.getByRole('button', {name: 'Double-click me'}).rightClick();
});
test('Mouse Click Test with iframe with position', async ({ page }) => {
  await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick');
  await page.pause();
  const frame = page.frameLocator('#iframeResult');

  //await frame.getByRole('button', {name: 'Double-click me'}).click({position: {x:10,y:10}});
  await frame.getByRole('button', {name: 'Double-click me'}).click({force: true});


 // await expect(frame.locator('#demo')).toHaveText('Hello World');
//   await frame.getByRole('button', {name: 'Double-click me'}).rightClick();
});

test('Mouse hover test', async({page}) => {
    await page.goto('https://www.emirates.com/in/english/book/?utm_source');
    await page.pause();
    await page.getByRole('button', {name: 'Accept', exact:'true'}).click(); //Accept for the pop up
    //await page.getByPlaceholder('What needs to be done?').
    // await page.locator('//*[text()="About booking online"]').first().hover(); // this is with xpath
    await page.getByText('About booking online').first().hover(); // this is with inbuilt locator getByText
    await page.close();
})
test('test with sequentailly entering the characters', async({page}) => {
 await page.goto('https://www.saucedemo.com/');
 await page.pause();
 await page.getByRole('textbox', {name: 'Username'}).pressSequentially('standard_user', {delay: 400}); //sequentially enters the characters one by one
 await page.getByRole('textbox' , {name:'Username'}).clear();
 await page.locator('#user-name').press('$'); // it presses dollar from the keyboard

})