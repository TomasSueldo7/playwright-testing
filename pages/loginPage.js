class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator("#Email");
    this.passwordInput = page.locator("#Password");
    this.loginButton = page.locator("button.button-1.login-button");
    this.messageError = page.locator(
      "div.message-error.validation-summary-errors",
    );
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.messageError.textContent();
  }
}

module.exports = { LoginPage };
