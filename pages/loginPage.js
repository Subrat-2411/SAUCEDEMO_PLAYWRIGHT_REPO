const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test=error]');
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com');
    await this.page.waitForLoadState('networkidle');
  }

  async fillCredentials(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username, password) {
    await this.fillCredentials(username, password);
    await this.clickLogin();
  }

  async getErrorMessageText() {
    return this.errorMessage.textContent();
  }

  async assertErrorContains(expected) {
    await expect(this.errorMessage).toContainText(expected);
  }

  async assertLoginButtonIsEnabled() {
    await expect(this.loginButton).toBeEnabled();
  }

  async assertLoggedIn() {
    await expect(this.page).toHaveURL(/inventory.html/);
  }
}

module.exports = { LoginPage };
