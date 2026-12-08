import {test} from '@playwright/test'
import {LoginPage} from '../PageObjects/LoginPage.js'
import {HomePage} from '../PageObjects/HomePage.js'
import {YourCartPage } from '../PageObjects/YourCartPage.js'
import {YourInfo} from '../PageObjects/YourInfo.js'
import { Overview } from '../PageObjects/Overview.js'
import {Confirmation} from '../PageObjects/Confirmation.js'
test('Opening and closing the application',async({page}) => {
    const loginPageInstance = new LoginPage(page);// this object is accepting a page fixture
    const homePageInstance = new HomePage(page);
    const yourCartInstance = new YourCartPage(page);
    const yourInfoInstance = new YourInfo(page);
    const overviewInstance = new Overview(page);
    const confirmationInstance = new Confirmation(page);


    await loginPageInstance.openApplication();
    await page.waitForTimeout(1000);
    await loginPageInstance.loginToApplication('standard_user','secret_sauce');
    
    await homePageInstance.addItemToCart();
    await page.waitForTimeout(1000);
   
    await yourCartInstance.checkoutApplication();
    await page.waitForTimeout(1000);
    
    await yourInfoInstance.yourInfo('Deep','Singh','45567');

    await overviewInstance.finishApplication();

    await confirmationInstance.orderConfirmation();

    await homePageInstance.logoutApplication();

    await loginPageInstance.closeApplication();

})