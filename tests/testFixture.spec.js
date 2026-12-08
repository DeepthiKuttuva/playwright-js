import {test} from '../myFixtures.js';//importing the fixture from myFixtures.js file, here file path should be given as ../myFixtures.js
test('my fixture test', async({qaURL}) => {
    console.log("inside test");
    console.log(qaURL);
})