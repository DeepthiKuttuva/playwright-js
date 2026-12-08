import {test} from '@playwright/test';
test('file upload test', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.pause();
    // this will be applicable only if input is present
    await page.locator('#file-upload').setInputFiles('tests/image1.png');// setinputFiles is the method to upload the file, and we have to give the path of the file, here we are giving the path of the file which is in our project folder
    await page.locator('#file-submit').click();
    await page.close();
})

test('test to remove the uploaded file', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.pause();
    await page.locator('#file-upload').setInputFiles('tests/image1.png');// setinputFiles is the method to upload the file, and we have to give the path of the file, here we are giving the path of the file which is in our project folder
    await page.locator('#file-upload').setInputFiles([]);// to remove the uploaded file, we have to give an empty array, so that it will remove the uploaded file   
    await page.locator('#file-submit').click();
    await page.close();
})
test('file upload test with multiple files', async({page}) => {
    await page.goto('https://www.file.io/');
    await page.pause();
    await page.locator('//label[@for="select-files-input"]').setInputFiles(['tests/image1.png', 'tests/image2.png']);// setinputFiles is the method to upload the file, and we have to give the path of the file, here we are giving the path of the file which is in our project folder
   // await page.locator('#file-submit').click();
    await page.close();
})
