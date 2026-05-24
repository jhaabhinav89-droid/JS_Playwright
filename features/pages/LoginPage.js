// features/pages/LoginPage.js
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  // Selectors
  usernameInput = 'input[name="username"]';
  passwordInput = 'input[name="password"]';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error-message';
  welcomeMessage = '.welcome';

  async navigateToLogin() {
    await this.goto('/login');
  }

  async enterUsername(username) {
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password);
  }

  async clickLogin() {
    await this.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isWelcomeMessageDisplayed() {
    return await this.isVisible(this.welcomeMessage);
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}

module.exports = LoginPage;
