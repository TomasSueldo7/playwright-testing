class HomePage {
  constructor(page) {
    this.page = page;
    this.logoutLink = page.locator("a.ico-logout"); // Logout button
    this.accountLink = page.locator("a.ico-account"); // Username indicator
    this.registerLink = page.locator("a.ico-register"); // Register button
  }

  async isLoggedIn() {
    const logoutVisible = await this.logoutLink.isVisible();
    const accountVisible = await this.accountLink.isVisible();
    return logoutVisible || accountVisible;
  }

  getRegisterLink() {
    return this.registerLink;
  }
}

module.exports = { HomePage };
