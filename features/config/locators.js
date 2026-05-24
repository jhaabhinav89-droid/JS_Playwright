// features/config/locators.js
/**
 * Centralized locators configuration
 * Format: { pageName: { elementName: 'selector' } }
 */

const locators = {
  login: {
    usernameInput: 'input[name="username"]',
    passwordInput: 'input[name="password"]',
    loginButton: 'button[type="submit"]',
    errorMessage: '.error-message',
    rememberMeCheckbox: 'input[type="checkbox"]',
    forgotPasswordLink: 'a[href="/forgot-password"]'
  },
  home: {
    welcomeMessage: '.welcome',
    userGreeting: '.user-greeting',
    mainContent: '.main-content',
    pageTitle: 'h1',
    sidebarNav: '.sidebar-nav'
  },
  dashboard: {
    pageTitle: 'h1',
    userGreeting: '.user-greeting',
    logoutButton: 'button[data-test="logout"]',
    mainContent: '.main-content',
    profileLink: 'a[data-test="profile"]',
    settingsLink: 'a[data-test="settings"]'
  },
  google: {
    searchInput: 'input[name="q"]',
    searchButton: 'button[name="btnK"]',
    searchResults: '.g',
    firstResult: 'div[data-sokoban-container] a'
  }
};

module.exports = locators;
