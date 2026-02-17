const { test, expect } = require("@playwright/test");
const { launchBrowser, navigateToLogin } = require("../utils/helpers");
const { LoginPage } = require("../pages/loginPage");
const { HomePage } = require("../pages/homePage");
require("dotenv").config();

test.describe("Login Scenario", () => {
  let browser, context, page;

  test.beforeAll(async () => {
    browser = await launchBrowser();
    context = await browser.newContext();
    page = await context.newPage();
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test("Successful login with valid credentials", async () => {
    await navigateToLogin(page);

    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.TEST_USER, process.env.TEST_PASSWORD);

    await expect(page).toHaveURL("https://demo.nopcommerce.com");
    const homePage = new HomePage(page);
    const loggedIn = await homePage.isLoggedIn();
    expect(loggedIn).toBe(true);
  });

  test("Failed login with invalid credentials", async () => {
    await navigateToLogin(page);

    const loginPage = new LoginPage(page);
    await loginPage.login("test@example.com", "prueba");

    await expect(page).toHaveURL(
      "https://demo.nopcommerce.com/login?returnurl=%2F",
    );
    const errorMsg = await loginPage.getErrorMessage();

    await expect(errorMsg).toContain(
      "Login was unsuccessful. Please correct the errors and try again.",
    );
  });
});
