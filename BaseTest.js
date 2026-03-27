const { test } = require('@playwright/test');
const { LoginPage } = require('./pages/loginPage');

const baseTest = test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

// Implement beforeEach hook
baseTest.beforeEach(async ({ page, loginPage }) => {
  console.log('=== Test Setup: Navigating to login page ===');
  await loginPage.navigate();
  console.log('✓ Login page loaded successfully');
});

// Implement afterEach hook
baseTest.afterEach(async ({ page }, testInfo) => {
  console.log(`=== Test Cleanup: ${testInfo.title} ===`);
  console.log(`Test Status: ${testInfo.status}`);
  if (testInfo.status !== 'passed') {
    console.log('✗ Test failed - Screenshot captured in Test_reports/Screenshot');
  } else {
    console.log('✓ Test passed');
  }
});

module.exports = { baseTest };
