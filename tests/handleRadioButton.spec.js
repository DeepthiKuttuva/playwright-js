import {test,expect} from '@playwright/test';
test('handle radio button',async({page}) => {
    await page.goto('https://www.bing.com/account/general?ru');
    await page.pause();
    await page.locator('#adlt_set_strict').check(); //for radio button also check is used
    await expect(page.locator('#adlt_set_strict')).toBeChecked(); //for assertion toBeChecked() is used
    await page.getByRole('radio', {name: 'Moderate'}).check();
    await expect(await page.getByRole('radio', {name: 'Moderate'}).isChecked()).toBeTruthy();
    await expect(await page.getByRole('radio', {name: 'Off'}).isChecked()).toBeFalsy();//isChecked returns a promise so await is used again after expect
    await page.getByLabel('Off').first().check();
    await page.close();
})