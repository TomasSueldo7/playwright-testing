const playwrightExtra = require("playwright-extra");
const stealth = require("puppeteer-extra-plugin-stealth")();

playwrightExtra.chromium.use(stealth);

async function launchBrowser() {
  const browser = await playwrightExtra.chromium.launch({
    headless: false,
  });
  return browser;
}

async function navigateToHome(page) {
  await page.goto("/", { waitUntil: "networkidle" });
}

async function navigateToLogin(page) {
  await page.goto("/login?returnUrl=%2F", { waitUntil: "networkidle" });
}

module.exports = { launchBrowser, navigateToHome, navigateToLogin };
