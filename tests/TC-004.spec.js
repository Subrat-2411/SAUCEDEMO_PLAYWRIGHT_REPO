const { expect } = require('@playwright/test');
const { baseTest } = require('../BaseTest');
const tc = require('../Testdata/commondata.json')['TC-004'];

baseTest.describe(`Login Scenario: ${tc.id}`, () => {
  baseTest(tc.id + ' - ' + tc.description, async ({ loginPage }) => {

    if (tc.username || tc.password) {
      await loginPage.assertLoginButtonIsEnabled();
    }

    await loginPage.login(tc.username, tc.password);

    if (tc.expectInventory) {
      await loginPage.assertLoggedIn();
    } else {
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(tc.expectedMessage);
    }
  });
});