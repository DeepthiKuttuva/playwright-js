# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: handleE2EscenarioWithEnvironment.spec.js >> handle e2e scenario
- Location: tests\handleE2EscenarioWithEnvironment.spec.js:2:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#add-to-cart-sauce-labs-bike-light')

```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test';
  2  | test('handle e2e scenario',async({page}) => {
  3  |     await page.goto('/'); // goto url
  4  |     // filling the username and password and clicking on login button
  5  |     await page.locator('#user-name').fill(process.env.username || 'standard_user');// mentioned in env file
  6  |     await page.locator('#password').fill(process.env.password || 'secret_sauce');
  7  |     await page.locator('#login-button').click();
  8  |     //landing on inventory page and add product to cart
> 9  |     await page.locator('#add-to-cart-sauce-labs-bike-light').click();
     |                                                              ^ Error: locator.click: Target page, context or browser has been closed
  10 |     // clicking on cart icon and landing on cart page
  11 |     await page.locator('#shopping_cart_container').click();
  12 |     //clicking on checkout button and landing on checkout page
  13 |     await page.locator('#checkout').click();
  14 |     //filling the details and clicking on continue button
  15 |     await page.locator('#first-name').fill('deep');
  16 |     await page.locator('#last-name').fill('singh');
  17 |     await page.locator('#postal-code').fill('500032');
  18 |     await page.locator('#continue').click();
  19 |     //finish the order
  20 |     await page.locator('#finish').click();
  21 |     //back to home page
  22 |     await page.locator('#back-to-products').click();
  23 |     //logout from homescreen
  24 |     await page.locator('#react-burger-menu-btn').click();
  25 |     await page.locator('#logout_sidebar_link').click();
  26 |     //close the browser
  27 |     await page.close();
  28 | })
```