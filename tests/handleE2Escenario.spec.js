import{test,expect} from '@playwright/test';
test('handle e2e scenario',async({page}) => {
    await page.goto('https://www.saucedemo.com'); // goto url
    // filling the username and password and clicking on login button
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    //landing on inventory page and add product to cart
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    // clicking on cart icon and landing on cart page
    await page.locator('#shopping_cart_container').click();
    //clicking on checkout button and landing on checkout page
    await page.locator('#checkout').click();
    //filling the details and clicking on continue button
    await page.locator('#first-name').fill('deep');
    await page.locator('#last-name').fill('singh');
    await page.locator('#postal-code').fill('500032');
    await page.locator('#continue').click();
    //finish the order
    await page.locator('#finish').click();
    //back to home page
    await page.locator('#back-to-products').click();
    //logout from homescreen
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    //close the browser
    await page.close();
})