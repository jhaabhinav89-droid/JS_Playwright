// features/support/hooks.js
const { Before, After, BeforeAll, AfterAll, setDefaultTimeout, AfterStep } = require('@cucumber/cucumber');

setDefaultTimeout(30 * 1000);

Before(async function () {
  // Initialize helper methods on world context
  this.isElementPresent = async (selector) => {
    try {
      await this.page.waitForSelector(selector, { timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  };

  this.waitForElement = async (selector, timeout = 5000) => {
    await this.page.waitForSelector(selector, { timeout });
  };

  this.takeScreenshot = async (filename) => {
    await this.page.screenshot({ path: filename });
  };

  this.getPageSource = async () => {
    return await this.page.content();
  };
});

// Take screenshot after each step for documentation purposes
AfterStep(async function (step) {
  if (this.page && step.result) {
    const isPassed = step.result.status === 'PASSED' || step.result.status === 'passed';
    if (isPassed) {
      try {
        const timestamp = Date.now();
        const screenshotPath = `test-results/screenshot-${timestamp}.png`;
        await this.page.screenshot({ path: screenshotPath });
      } catch (error) {
        // Non-critical error
      }
    }
  }
});

After(async function (scenario) {
  if (this.page && this.context) {
    if (scenario.result.status === 'FAILED') {
      const timestamp = Date.now();
      const screenshotPath = `test-results/screenshot-${timestamp}.png`;
      try {
        await this.page.screenshot({ path: screenshotPath });
        this.attach(`Screenshot saved: ${screenshotPath}`, 'text/plain');
      } catch (error) {
        console.log('Error taking failure screenshot:', error.message);
      }
    }
    await this.context.close();
  }

  if (this.browser) {
    await this.browser.close();
  }
});
