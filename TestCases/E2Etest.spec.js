import {test} from '@playwright/test'
import { PageManager } from '../PageObjects/PageManager'
test('E2E test', async({page})  => {
const pageManagerInstance = new PageManager(page);

await pageManagerInstance.getLoginPageInstance().openApplication();//don't forget that brackets near getLoginPageInstance ,it shoild be like a method
await page.waitForTimeout(1000);
await pageManagerInstance.getLoginPageInstance().loginToApplication('standard_user','secret_sauce');
    
await pageManagerInstance.getHomePageInstance().addItemToCart();
await page.waitForTimeout(1000);
   
await pageManagerInstance.getYourCartInstance().checkoutApplication();
await page.waitForTimeout(1000);
    
await pageManagerInstance.getYourInfoinstance().yourInfo('Deep','Singh','45567');

await pageManagerInstance.getOverviewInstance().finishApplication();

await pageManagerInstance.getConfirmationInstance().orderConfirmation();

await pageManagerInstance.getHomePageInstance().logoutApplication();

await pageManagerInstance.getLoginPageInstance().closeApplication();
})