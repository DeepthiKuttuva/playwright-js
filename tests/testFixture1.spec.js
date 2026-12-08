import {test} from '../myFixture2';
test('open application', async({logintest,page}) => {
await page.waitForTimeout(1000);
await page.locator('#sb_form_q').fill('Deepthi');

})