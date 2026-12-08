// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  //testDir: './tests/examples',//This configuration sets the directory where Playwright will look for test files. In this case, it is set to './tests/examples', which means that Playwright will search for test files in the 'examples' folder located inside the 'tests' directory. You can change this path to point to a different directory if your test files are located elsewhere.
//  testDir: './tests', //for other tests
  testDir: './testCases', //for page object tests
  /* Run tests in files in parallel */
  fullyParallel: true,// here execution 
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
  retries: 2,//This configuration sets the number of retries for failed tests to 0, meaning that if a test fails, it will not be retried. This can be useful in scenarios where you want to ensure that tests are stable and do not pass due to flakiness or intermittent issues.
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,//Number of browsers it is gonna launch
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html', //default html report -- a proper report is genertaed
  //reporter: "allure-playwright",
  //reporter: 'list', //on command prompt , it was tested, what all tests ran it displayed, but no report, either here we can give or in command prompt we cn give
  //reporter: 'line', //on command prompt , it was tested, just showed 3 tests passed, but no report, either here we can give or in command prompt we cn give
  //reporter: [['json', {  outputFile: 'test-results.json' }]],//This configuration sets the reporter for Playwright test results to JSON format. The test results will be saved in a file named 'test-results.json'. This can be useful for integrating with other tools or for further analysis of test results.
  //reporter: [['junit', { outputFile: 'results.xml' }]],//This configuration sets the reporter for Playwright test results to JUnit format. The test results will be saved in a file named 'results.xml'. This format is commonly used for integrating with continuous integration (CI) systems and test reporting tools that support JUnit XML format.
  //reporter: 'dot',
  // reporter: [//cosutumizing report as per various formats
  //   ['json', {  outputFile: 'test-results.json' }],
  //   ['junit', { outputFile: 'results.xml' }],
  //   ['html'],
  //   ['line'],
  //   ['list'], 
  //   ['dot'],  
  // ],
  timeout: 50 * 1000,//The default timeout is 30000 milliseconds (or 30 seconds). You can change this value to a different number of milliseconds, or you can set it to 0 to disable the timeout entirely.
  globalTimeout: 120000,
  expect: {
    /**
     * Maximum time expect() should wait for the condition to be met.
     */
    timeout: 7 * 1000,//The default timeout is 5000 milliseconds (or 5 seconds). You can change this value to a different number of milliseconds, or you can set it to 0 to disable the timeout entirely.
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    //baseURL: 'http://saucedemo.com',
    baseURL: process.env.URL || 'https://www.saucedemo.com',//In real applications we use //This configuration sets the base URL for all test actions in Playwright. It allows you to use relative URLs in your test scripts, making it easier to write and maintain tests. The base URL is set to 'http://saucedemo.com', which means that any relative URLs used in the tests will be resolved against this base URL. For example, if you use `await page.goto('/login')`, it will navigate to 'http://saucedemo.com/login'.
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',// This configuration sets the trace collection mode to "on-first-retry". It means that if a test fails and is retried, Playwright will collect a trace of the test execution during the first retry attempt. This trace can be useful for debugging and understanding why the test failed. The trace includes information about network requests, DOM snapshots, console logs, and other relevant data that can help diagnose issues in the test., it will give trace for first retry only not the second retry, if trace is off, trace is not captured.
    headless: true,
   // video: 'on',//This configuration sets the video recording mode to "on". It means that Playwright will record a video of the test execution for every test run. The recorded video can be useful for reviewing the test execution, especially when tests fail or encounter issues. The video captures the browser interactions, including clicks, navigation, and other actions performed during the test.
   // video: 'off',//This configuration sets the video recording mode to "off". It means that Playwright will not record videos of the test execution. No video files will be generated for any test runs. This can be useful when you want to save disk space or when video recording is not necessary for your testing purposes.
    video: {
      mode: 'on-first-retry',
      size: { width: 640, height: 480 },
    }
    
   // actionTimeout: 4000,
    // navigationTimeout: 6000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],viewport: { width: 1440, height: 812 }  },//channel is given as HTTP/2 error
    },
    {
      name: 'dev',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com'
        },
    },
 

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'deepthi123',
      use: { ...devices['Desktop Edge'], headless: false },//This is a custom project configuration for Microsoft Edge browser with headless mode disabled. It allows you to run tests specifically on Edge while keeping the other browsers in their default configurations.
    },
    {
      name: 'safari',
      use: { ...devices['iPhone 12'], headless: false },//This is a custom project configuration for iPhone 12 browser with headless mode disabled. It allows you to run tests specifically on Mobile Safari while keeping the other browsers in their default configurations.
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

