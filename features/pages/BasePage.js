// features/pages/BasePage.js
class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Highlight element with visual indicator (yellow border)
  async highlightElement(selector, duration = 1000) {
    try {
      await this.page.evaluate((sel, dur) => {
        const elements = document.querySelectorAll(sel);
        elements.forEach(el => {
          const originalStyle = el.getAttribute('style') || '';
          el.setAttribute('style', `${originalStyle}; border: 3px solid #FFD700 !important; box-shadow: 0 0 15px #FFD700, inset 0 0 10px rgba(255, 215, 0, 0.5) !important; background-color: rgba(255, 215, 0, 0.1) !important;`);
          setTimeout(() => {
            el.setAttribute('style', originalStyle);
          }, dur);
        });
      }, selector, duration);
    } catch (e) {
      // Silently fail if highlight doesn't work
    }
  }

  async goto(url) {
    await this.page.goto(url);
  }

  // Generic fill with selector (CSS or XPath)
  async fill(selector, text) {
    await this.highlightElement(selector);
    await this.page.fill(selector, text);
  }

  // Generic click with selector (CSS or XPath)
  async click(selector) {
    await this.highlightElement(selector);
    await this.page.click(selector);
  }

  // Get text content
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  // Get all matching elements
  async getAll(selector) {
    return await this.page.locator(selector).all();
  }

  // Wait for element to be visible
  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  // Check if element is visible
  async isVisible(selector) {
    return await this.page.isVisible(selector);
  }

  // Get current URL
  async getUrl() {
    return this.page.url();
  }

  // Reload page
  async reload() {
    await this.page.reload();
  }

  // Go back
  async goBack() {
    await this.page.goBack();
  }

  // Type text character by character
  async type(selector, text) {
    await this.highlightElement(selector);
    await this.page.locator(selector).type(text);
  }

  // Select option from dropdown
  async selectOption(selector, value) {
    await this.highlightElement(selector);
    await this.page.selectOption(selector, value);
  }

  // Generic method to check if element exists
  async isPresent(selector) {
    try {
      await this.page.waitForSelector(selector, { timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  // Double click
  async doubleClick(selector) {
    await this.highlightElement(selector);
    await this.page.dblclick(selector);
  }

  // Right click
  async rightClick(selector) {
    await this.highlightElement(selector);
    await this.page.click(selector, { button: 'right' });
  }

  // Get attribute value
  async getAttribute(selector, attribute) {
    return await this.page.getAttribute(selector, attribute);
  }

  // Hover over element
  async hover(selector) {
    await this.highlightElement(selector);
    await this.page.hover(selector);
  }

  // Check checkbox
  async check(selector) {
    await this.highlightElement(selector);
    await this.page.check(selector);
  }

  // Uncheck checkbox
  async uncheck(selector) {
    await this.highlightElement(selector);
    await this.page.uncheck(selector);
  }

  // Clear input field
  async clear(selector) {
    await this.highlightElement(selector);
    await this.page.locator(selector).clear();
  }

  // Wait for URL
  async waitForUrl(urlPattern) {
    await this.page.waitForURL(urlPattern);
  }

  // Get element count
  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }

  // Press key
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  // Switch to iframe
  async switchToFrame(selector) {
    const frame = await this.page.frameLocator(selector);
    return frame;
  }

  // Take screenshot
  async takeScreenshot(filename) {
    await this.page.screenshot({ path: filename });
  }

  // Wait for function
  async waitForFunction(func, timeout = 5000) {
    await this.page.waitForFunction(func, { timeout });
  }
}

module.exports = BasePage;
