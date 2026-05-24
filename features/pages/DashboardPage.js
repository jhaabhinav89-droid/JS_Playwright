// features/pages/DashboardPage.js
const BasePage = require('./BasePage');

class DashboardPage extends BasePage {
  // Selectors
  pageTitle = 'h1';
  userGreeting = '.user-greeting';
  logoutButton = 'button[data-test="logout"]';
  sidebarNav = '.sidebar-nav';
  mainContent = '.main-content';

  async isOnDashboard() {
    return await this.isVisible(this.mainContent);
  }

  async getPageTitle() {
    return await this.getText(this.pageTitle);
  }

  async getUserGreeting() {
    return await this.getText(this.userGreeting);
  }

  async clickLogout() {
    await this.click(this.logoutButton);
  }

  async navigateToMenu(menuItem) {
    await this.click(`a[data-test="${menuItem}"]`);
  }
}

module.exports = DashboardPage;
