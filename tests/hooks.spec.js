import {test} from '@playwright/test';
test('hooks test1', async({page}) => {
  console.log("hook test 1");
})
test('hooks test2', async({page}) => {
  console.log("hook test 2");
})
test.beforeEach(async ({page}) => {
    console.log("Before each test");
})
test.afterEach(async({page}) => {
    console.log("after each test");
} )
test.beforeAll(async({}) => {
    console.log("before all");
})
test.beforeAll(async({}) => {
    console.log("after all");
})