const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const tc = require('../Testdata/commondata.json')['TC-007'];

test.describe(`Login Scenario: ${tc.id}`, () => {
  test(tc.id + ' - ' + tc.description, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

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