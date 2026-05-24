// features/support/world.js
const { World } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.page = null;
    this.context = null;
  }

  async initializePages() {
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
  }
}

module.exports = { CustomWorld };
