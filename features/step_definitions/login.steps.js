// features/step_definitions/login.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

Given('I navigate to the login page', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigateToLogin();
});

When('I enter username {string}', async function (username) {
  const loginPage = new LoginPage(this.page);
  await loginPage.enterUsername(username);
});

When('I enter password {string}', async function (password) {
  const loginPage = new LoginPage(this.page);
  await loginPage.enterPassword(password);
});

When('I click the login button', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.clickLogin();
});

When('I login with username {string} and password {string}', async function (username, password) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(username, password);
});

Then('I should see the dashboard', async function () {
  const dashboardPage = new DashboardPage(this.page);
  const isOnDashboard = await dashboardPage.isOnDashboard();
  expect(isOnDashboard).toBeTruthy();
});

Then('I should see the welcome message', async function () {
  const dashboardPage = new DashboardPage(this.page);
  const isWelcomeVisible = await dashboardPage.isOnDashboard();
  expect(isWelcomeVisible).toBeTruthy();
});

Then('I should see an error message', async function () {
  const loginPage = new LoginPage(this.page);
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toBeTruthy();
});
