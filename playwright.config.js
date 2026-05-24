// playwright.config.js
module.exports = {
  use: {
    baseURL: 'https://example.com',
    browserName: process.env.BROWSER || 'chromium',
    headless: !process.env.HEADED,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 15000,
    navigationTimeout: 30000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },
  timeout: 30000,
  retries: 0
};
