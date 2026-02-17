class RegisterPage {
  constructor(page) {
    this.page = page;
    this.genderMale = page.locator("#gender-male");
    this.genderFemale = page.locator("#gender-female");
    this.firstName = page.locator("#FirstName");
    this.lastName = page.locator("#LastName");
    this.emailInput = page.locator("#Email");
    this.companyName = page.locator("#Company");
    this.newsletterCheckbox = page.locator(
      "#NewsLetterSubscriptions_0__IsActive",
    );
    this.password = page.locator("#Password");
    this.confirmPassword = page.locator("#ConfirmPassword");
    this.registerButton = page.locator("#register-button");
  }

  async register(user) {
    user.gender === "male"
      ? await this.genderMale.check()
      : await this.genderFemale.check();
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.companyName.fill(user.companyName);
    user.isSuscribed ? await this.newsletterCheckbox.check() : null;
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.password);
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
