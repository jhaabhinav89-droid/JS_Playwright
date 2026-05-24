// features/step_definitions/generic.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium, firefox, webkit } = require('playwright');

const urls = require('../config/urls');

const browsers = {
  chrome: chromium,
  chromium: chromium,
  firefox: firefox,
  webkit: webkit,
  safari: webkit
};

// ==================== GIVEN STEPS ====================

Given('the user launch {string} in {string}', async function (appName, browserName) {
  const browserType = browsers[browserName.toLowerCase()] || chromium;

  this.browser = await browserType.launch({
    headless: !process.env.HEADED
  });

  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  this.page = await this.context.newPage();

  const url = urls[appName.toLowerCase()] || appName;
  await this.page.goto(url);
  this.currentApp = appName;
});

Given('the user navigates to {string}', async function (urlOrApp) {
  if (!this.page) {
    throw new Error('Browser not launched. Use "Given the user launch" first');
  }

  const url = urls[urlOrApp.toLowerCase()] || urlOrApp;
  await this.page.goto(url);
});

Given('the user is on {string} page', async function (pageName) {
  if (!this.page) {
    throw new Error('Browser not launched');
  }

  const url = urls[pageName.toLowerCase()] || `/${pageName}`;
  await this.page.goto(url);
});

Given('the user waits for {int} second', async function (seconds) {
  await this.page.waitForTimeout(seconds * 1000);
});

Given('the user waits for {int} seconds', async function (seconds) {
  await this.page.waitForTimeout(seconds * 1000);
});

// ==================== WHEN STEPS - CLICK ====================

When('the user click on {string} of {string} page', async function (locator, pageName) {
  await this.page.click(locator);
});

When('the user clicks on {string}', async function (locator) {
  await this.page.click(locator);
});

When('the user double click on {string}', async function (locator) {
  await this.page.dblclick(locator);
});

When('the user right click on {string}', async function (locator) {
  await this.page.click(locator, { button: 'right' });
});

// ==================== WHEN STEPS - TEXT INPUT ====================

When('the user enters {string} in {string} of {string} page', async function (text, locator, pageName) {
  await this.page.fill(locator, text);
});

When('the user enters {string} in {string}', async function (text, locator) {
  await this.page.fill(locator, text);
});

When('the user types {string} in {string}', async function (text, locator) {
  await this.page.locator(locator).type(text);
});

When('the user clears {string}', async function (locator) {
  await this.page.locator(locator).clear();
});

When('the user clears input {string}', async function (locator) {
  await this.page.locator(locator).clear();
});

// ==================== WHEN STEPS - FORM ACTIONS ====================

When('the user checks {string}', async function (locator) {
  await this.page.check(locator);
});

When('the user unchecks {string}', async function (locator) {
  await this.page.uncheck(locator);
});

When('the user selects {string} from {string}', async function (value, locator) {
  await this.page.selectOption(locator, value);
});

When('the user selects {string} in {string}', async function (value, locator) {
  await this.page.selectOption(locator, value);
});

// ==================== WHEN STEPS - MOUSE ACTIONS ====================

When('the user hovers over {string}', async function (locator) {
  await this.page.hover(locator);
});

When('the user hovers on {string}', async function (locator) {
  await this.page.hover(locator);
});

// ==================== WHEN STEPS - KEYBOARD ====================

When('the user presses {string} key', async function (key) {
  await this.page.keyboard.press(key);
});

When('the user presses {string}', async function (key) {
  await this.page.keyboard.press(key);
});

When('the user enters text {string}', async function (text) {
  await this.page.keyboard.type(text);
});

// ==================== WHEN STEPS - PAGE NAVIGATION ====================

When('the user refreshes the page', async function () {
  await this.page.reload();
});

When('the user goes back', async function () {
  await this.page.goBack();
});

When('the user goes forward', async function () {
  await this.page.goForward();
});

// ==================== THEN STEPS - ELEMENT PRESENCE ====================

Then('the user validates {string} is present in the {string} page', async function (locator, pageName) {
  const isPresent = await this.isElementPresent(locator);
  expect(isPresent).toBeTruthy();
});

Then('the user validates {string} is present', async function (locator) {
  const isPresent = await this.isElementPresent(locator);
  expect(isPresent).toBeTruthy();
});

Then('the user validates {string} is not present', async function (locator) {
  const isPresent = await this.isElementPresent(locator);
  expect(isPresent).toBeFalsy();
});

Then('the user validates {string} is not present in the {string} page', async function (locator, pageName) {
  const isPresent = await this.isElementPresent(locator);
  expect(isPresent).toBeFalsy();
});

// ==================== THEN STEPS - ELEMENT VISIBILITY ====================

Then('the user validates {string} is visible in the {string} page', async function (locator, pageName) {
  const isVisible = await this.page.isVisible(locator);
  expect(isVisible).toBeTruthy();
});

Then('the user validates {string} is visible', async function (locator) {
  const isVisible = await this.page.isVisible(locator);
  expect(isVisible).toBeTruthy();
});

Then('the user validates {string} is not visible', async function (locator) {
  const isVisible = await this.page.isVisible(locator);
  expect(isVisible).toBeFalsy();
});

Then('the user validates {string} is not visible in the {string} page', async function (locator, pageName) {
  const isVisible = await this.page.isVisible(locator);
  expect(isVisible).toBeFalsy();
});

// ==================== THEN STEPS - TEXT CONTENT ====================

Then('the user validates {string} contains text {string}', async function (locator, expectedText) {
  const text = await this.page.textContent(locator);
  expect(text).toContain(expectedText);
});

Then('the user validates text {string} is in {string}', async function (expectedText, locator) {
  const text = await this.page.textContent(locator);
  expect(text).toContain(expectedText);
});

Then('the user validates {string} text is {string}', async function (locator, expectedText) {
  const text = await this.page.textContent(locator);
  expect(text?.trim()).toBe(expectedText);
});

// ==================== THEN STEPS - INPUT VALUE ====================

Then('the user validates {string} has value {string}', async function (locator, expectedValue) {
  const value = await this.page.inputValue(locator);
  expect(value).toBe(expectedValue);
});

Then('the user validates input {string} has value {string}', async function (locator, expectedValue) {
  const value = await this.page.inputValue(locator);
  expect(value).toBe(expectedValue);
});

// ==================== THEN STEPS - ATTRIBUTES ====================

Then('the user validates {string} has attribute {string} with value {string}', async function (locator, attribute, expectedValue) {
  const value = await this.page.getAttribute(locator, attribute);
  expect(value).toBe(expectedValue);
});

Then('the user validates {string} attribute {string} is {string}', async function (locator, attribute, expectedValue) {
  const value = await this.page.getAttribute(locator, attribute);
  expect(value).toBe(expectedValue);
});

// ==================== THEN STEPS - PAGE INFO ====================

Then('the user validates the page title is {string}', async function (expectedTitle) {
  const title = await this.page.title();
  expect(title).toContain(expectedTitle);
});

Then('the user validates the page title contains {string}', async function (titlePart) {
  const title = await this.page.title();
  expect(title).toContain(titlePart);
});

Then('the user validates the current URL is {string}', async function (expectedUrl) {
  const currentUrl = this.page.url();
  expect(currentUrl).toBe(expectedUrl);
});

Then('the user validates the current URL contains {string}', async function (urlPart) {
  const currentUrl = this.page.url();
  expect(currentUrl).toContain(urlPart);
});

// ==================== THEN STEPS - ELEMENT COUNT ====================

Then('the user validates {string} count is {int}', async function (locator, expectedCount) {
  const count = await this.page.locator(locator).count();
  expect(count).toBe(expectedCount);
});

Then('the user validates {string} count is greater than {int}', async function (locator, minCount) {
  const count = await this.page.locator(locator).count();
  expect(count).toBeGreaterThan(minCount);
});

Then('the user validates {string} count is less than {int}', async function (locator, maxCount) {
  const count = await this.page.locator(locator).count();
  expect(count).toBeLessThan(maxCount);
});

// ==================== HELPER FUNCTIONS ====================

function attachHelpers(world) {
  world.isElementPresent = async (selector) => {
    try {
      await world.page.waitForSelector(selector, { timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  };

  world.waitForElement = async (selector, timeout = 5000) => {
    await world.page.waitForSelector(selector, { timeout });
  };

  world.takeScreenshot = async (filename) => {
    await world.page.screenshot({ path: filename });
  };

  world.getPageSource = async () => {
    return await world.page.content();
  };
}

// Attach helpers to world in hooks
module.exports = { attachHelpers };

