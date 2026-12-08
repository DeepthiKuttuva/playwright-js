import {test,expect} from '@playwright/test';
test('drag and drop test', async({page}) => {
    await page.goto('https://jqueryui.com/droppable/');
    await page.pause();
    const frame1 =await page.frameLocator('.demo-frame');
    const dragAndDrop = await frame1.locator('#draggable').dragTo(frame1.locator('#droppable'));//drag to methos is used
    console.log(dragAndDrop); // no need to keep one more const dragAndDrop, whatever const frame1 we have we can use it , one more const was giving undefined
})
test('drag and drop test 2', async({page}) => {
    await page.goto('https://jqueryui.com/droppable/');
    await page.pause();
    const frame1= await page.frameLocator('.demo-frame');
    await frame1.locator('#draggable').dragTo(frame1.locator('#droppable'));
    await expect(frame1.locator('#droppable')).toBeVisible();//for visibility
    await expect(frame1.locator('#droppable')).toHaveText('Dropped!');// to show if it has text
})
test('drag and drop test mouse hover', async({page}) => {
    await page.goto('https://jqueryui.com/droppable/');
    await page.pause();
    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#draggable').hover();
    await page.mouse.down();
    await frame1.locator('#droppable').hover();
    await page.mouse.up();
    await expect(frame1.locator('#droppable')).toBeVisible();
    await page.close();
})
