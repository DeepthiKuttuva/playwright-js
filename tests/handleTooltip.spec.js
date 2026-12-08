import {test,expect} from '@playwright/test';
test.only('Handle Tooltip Test', async ({ page }) => {
  await page.goto('https://jqueryui.com/tooltip/');
  await page.pause();
  const frame1 = await page.frame({url: 'https://jqueryui.com/resources/demos/tooltip/default.html'});// be careful while using frame and giving url if not sure use framelocator
  const tooltip = await frame1.locator('#age').getAttribute('title');
  await expect(tooltip).toBe('We ask for your age only for statistical purposes.');
  console.log(tooltip);
});
test('handle iFrames using frame', async({page}) => {
    await page.goto('https://jqueryui.com/tooltip/');
    await page.pause();
    const frame = await page.frame({url: 'https://jqueryui.com/resources/demos/tooltip/default.html'}) //here we are using frame with url
    await frame.locator('#age').fill('38');
    console.log(frame);
})