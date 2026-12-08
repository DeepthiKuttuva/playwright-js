import {test,expect} from '@playwright/test';
//grouping the tests, and for that we use describe keyword
// if we wanna execute with either of the tags then npx playwright test --grep "@smoke|@reg"
//if we wanna execute with one tag npx playwright test --grep "@reg"

    test('test1', {tag: '@smoke'}, async({page}) => { //to include single tag, keep in flower braces and include a comma before async
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test2',{tag:['@smoke', '@reg']},async({page}) => {
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test3',{tag:['@smoke','@story1','@reg']}, async({page}) => {//for multiple tags give in arrya format
      await page.goto('https://www.saucedemo.com/');  
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    })
    test('test4',{tag:['@story2','@reg']}, async({page}) => {
      test.slow();  
      await page.goto('https://www.saucedemo.com/');
      await page.locator('[data-test="username"]').fill('deep');
      await page.locator('[data-test="password"]').fill('pass');
      await page.locator('[data-test="login-button"]').click();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
      
    })

