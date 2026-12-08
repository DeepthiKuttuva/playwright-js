import{test as base} from '@playwright/test';
export const test =base.extend({
logintest: async({page}, use) => {
    await page.goto('https://www.bing.com')
    await page.pause();
    console.log("Before fixture");
    await use();
    console.log("after fixture");
    await page.close();
}
})