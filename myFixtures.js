import {test as base} from '@playwright/test';// here base is alias for test, we can use any name instead of base, but it is a good practice to use base as alias for test
// to use the fixture across all the tests we have to export the base test
export const test = base.extend({//we use extend when we use base instead of test, we can use any name instead of base, but it is a good practice to use base as alias for test
    qaURL: async({}, use) =>{
        // use is something that is helpful to execute the test
    const qaURL = 'https://www.saucedemo.com/';
    console.log("before fixture");
    await use(qaURL);
    console.log("after fixture");
}
})