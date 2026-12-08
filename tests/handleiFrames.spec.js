import {test,expect} from '@playwright/test';
test('Handling iFrames using framelocator', async({page}) => {
    await page.goto('https://jqueryui.com/tooltip/');
    await page.pause();
    await page.frameLocator('.demo-frame').getByLabel('Your age').fill('38');//iframe when used we use framelocator , then again use locator by label or role or css and then use fill if required

})
test('handle iFrames using frame', async({page}) => {
    await page.goto('https://jqueryui.com/tooltip/');
    await page.pause();
    const frame = await page.frame({url: 'https://jqueryui.com/resources/demos/tooltip/default.html'}) //here we are using frame with url
    await frame.locator('#age').fill('38');
    console.log(frame);
})
//multple iframes didnt work as per video, it was shwoing error at url and returning null
test('multiple iframes test', async({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.pause();
    const frame3 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    const childframe = await frame3.childFrames();
    await childframe[0].getByText('Hi, I am the UI.Vision IDE').check();
    console.log(frame3);
    await page.close();
})
