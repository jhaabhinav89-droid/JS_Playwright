# Playwright BDD Cucumber Framework

A complete testing framework using Playwright, Cucumber (BDD), and Page Object Model pattern with **40+ generic, parameterized step definitions**.

## 🎯 Key Features

✨ **100% Generic Steps (UI)** - Pass selectors/XPath directly in each step, no configuration needed
✨ **50+ Generic API Steps** - Complete API testing with auth, headers, certificates
✨ **CSS & XPath Support** - Use any Playwright selector format
✨ **Page Object Model** - Reusable page classes with common actions
✨ **BDD with Cucumber** - Human-readable test scenarios in Gherkin syntax
✨ **Multi-browser** - Run tests on Chromium, Firefox, or WebKit
✨ **Multi-auth** - Basic, Bearer, API Key, OAuth, JWT, Mutual TLS, HMAC
✨ **Certificates** - Client certs, CA validation, Certificate pinning
✨ **Auto Evidence** - Screenshots and videos on failure
✨ **HTML Reports** - Beautiful test results

## 📁 Project Structure

```
features/
├── pages/              # Page Object Model classes
│   └── BasePage.js     # Base class with all generic methods
├── step_definitions/   
│   └── generic.steps.js    # 40+ parameterized steps
├── support/
│   ├── hooks.js        # Browser setup/teardown
│   └── world.js        # Shared context
├── config/
│   ├── locators.js     # Optional: centralized selectors
│   └── urls.js         # Application URLs
├── *.feature           # Feature files
```

## 🚀 Quick Start

```bash
npm install
npm test                    # Run tests
npm run test:headed        # See browser
npm run test:debug         # Debug mode
```

## 💡 Usage Examples

### Launch Browser & Validate
```gherkin
Given the user launch "google" in "chrome"
Then the user validates "input[name='q']" is present
```

### Fill Form with Any Selector
```gherkin
# CSS selector
When the user enters "test@example.com" in "input[name='email']"

# XPath
When the user enters "password123" in "//input[@name='password']"

# Data attribute
When the user enters "admin" in "[data-testid='username']"
```

### Click & Validate
```gherkin
When the user click on "button[type='submit']"
And the user waits for 2 seconds
Then the user validates "//div[@class='dashboard']" is visible
And the user validates the page title contains "Dashboard"
```

### Form Interactions
```gherkin
When the user selects "USA" from "#country"
And the user checks "//input[@name='remember']"
And the user click on "//button[contains(text(), 'Login')]"
Then the user validates "//h1" contains text "Welcome"
```

## 📚 Complete Step Reference

### Given Steps
```gherkin
Given the user launch "<app>" in "<browser>"
Given the user navigates to "<url>"
Given the user is on "<page>" page
Given the user waits for <seconds> seconds
```

### When Steps - Actions
```gherkin
When the user click on "<selector>"
When the user double click on "<selector>"
When the user right click on "<selector>"
When the user enters "<text>" in "<selector>"
When the user types "<text>" in "<selector>"
When the user clears "<selector>"
When the user checks "<selector>"
When the user selects "<value>" from "<selector>"
When the user hovers over "<selector>"
When the user presses "<key>" key
When the user refreshes the page
When the user goes back
When the user goes forward
```

### Then Steps - Validations
```gherkin
Then the user validates "<selector>" is present
Then the user validates "<selector>" is not present
Then the user validates "<selector>" is visible
Then the user validates "<selector>" contains text "<text>"
Then the user validates "<selector>" has value "<value>"
Then the user validates "<selector>" has attribute "<attr>" with value "<val>"
Then the user validates the page title is "<title>"
Then the user validates the current URL contains "<text>"
Then the user validates "<selector>" count is <number>
```

## 🎮 Supported Browsers

```bash
# Chrome/Chromium (default)
npm test

# Firefox
npm run test:firefox

# Safari (WebKit)
npm run test:webkit

# Headed mode - see the browser
npm run test:headed

# Debug mode - pause execution
npm run test:debug
```

## 📍 Selector Examples

### CSS Selectors
```gherkin
When the user click on "button[type='submit']"
When the user enters "admin" in "input[name='username']"
When the user enter "text" in ".search-input"
When the user enter "text" in "#email-field"
```

### XPath
```gherkin
When the user click on "//button[@type='submit']"
When the user enters "admin" in "//input[@name='username']"
When the user click on "//a[contains(text(), 'Login')]"
When the user click on "//div[@class='modal']//button[1]"
```

### Data Attributes
```gherkin
When the user click on "[data-testid='login-btn']"
When the user enters "test" in "[data-test='email']"
When the user validates "[data-role='alert']" is visible
```

## 🔥 Real Scenario Example

```gherkin
Feature: User Login Flow

  Scenario: Successful login
    Given the user launch "localhost" in "chrome"
    When the user enters "john@example.com" in "input[name='email']"
    And the user enters "SecurePass123" in "//input[@name='password']"
    And the user click on "button[type='submit']"
    And the user waits for 2 seconds
    Then the user validates "//div[@class='dashboard']" is visible
    And the user validates the page title contains "Dashboard"
    And the user validates "//h1" contains text "Welcome"

  Scenario: Search with validation
    Given the user launch "google" in "firefox"
    When the user enters "Playwright testing" in "input[name='q']"
    And the user presses "Enter" key
    And the user waits for 2 seconds
    Then the user validates the current URL contains "q=Playwright"
    And the user validates "//div[@class='g']" count is greater than 5
```

## 💻 API Testing Examples

### Basic API Testing
```gherkin
Given the user initializes API client for "jsonplaceholder"
When the user makes a GET request to "getPosts"
Then the user validates response status is 200
And the user validates response body is an array
```

### With Authentication
```gherkin
Given the user initializes API client for "localhost" with "bearerToken" authentication
When the user makes a GET request to "getUsers"
Then the user validates response status is 200
```

### With Client Certificates
```gherkin
Given the user initializes API client for "localhost" with "basicAuth" auth and "clientCert" certificate
When the user makes a GET request to "getUsers"
Then the user validates response status is 200
```

### CRUD Operations
```gherkin
When the user makes a POST request to "createUser" with JSON:
  """
  {"name": "John", "email": "john@example.com"}
  """
Then the user validates response status is 201
And the user extracts "id" from response and stores as "userId"

When the user makes a GET request to "getUser" with path params:
  | id | stored_userId |
Then the user validates response status is 200

When the user makes a PUT request to "updateUser" with path params and body:
  | id   | stored_userId          |
  | body | {"name": "Jane Doe"}  |
Then the user validates response status is 200

When the user makes a DELETE request to "deleteUser" with path params:
  | id | stored_userId |
Then the user validates response status is 200
```

## 📊 Test Reports

HTML reports are generated in `test-results/` after each run:
```bash
test-results/
├── report.html
├── report.json
├── screenshot-*.png
└── video-*.webm
```

## 🐛 Debugging

```bash
# Debug mode - pauses execution
PWDEBUG=1 npm test

# Headed mode - see the browser
HEADED=true npm test

# Specific browser
BROWSER=firefox npm test

# Combine options
BROWSER=firefox HEADED=true npm test
```

## 🏗️ Page Object Model

BasePage includes 20+ generic methods:

```javascript
await page.click(selector)
await page.fill(selector, text)
await page.getText(selector)
await page.isVisible(selector)
await page.waitForElement(selector)
await page.hover(selector)
await page.check(selector)
await page.selectOption(selector, value)
// ... and more
```

## 📖 Documentation

- **[GENERIC_PARAMETERIZED_STEPS.md](./GENERIC_PARAMETERIZED_STEPS.md)** - Complete UI step reference with examples
- **[GENERIC_STEPS_CHEATSHEET.md](./GENERIC_STEPS_CHEATSHEET.md)** - UI steps quick reference
- **[API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)** - Complete API testing guide
- **[API_TESTING_CHEATSHEET.md](./API_TESTING_CHEATSHEET.md)** - API testing quick reference

## 🛠️ Configuration Files

### UI Testing Config
**`features/config/urls.js`** - Application URLs
```javascript
const urls = {
  google: 'https://www.google.com',
  localhost: 'http://localhost:3000',
  login: '/login'
};
```

**`features/config/locators.js`** - Optional: Centralized selectors (not required)
```javascript
const locators = {
  login: {
    usernameInput: 'input[name="username"]',
    loginButton: 'button[type="submit"]'
  }
};
```

### API Testing Config
**`features/config/api.endpoints.js`** - API endpoints
```javascript
const apiEndpoints = {
  localhost: {
    baseUrl: 'http://localhost:3000/api',
    login: { endpoint: '/auth/login', method: 'POST' },
    getUsers: { endpoint: '/users', method: 'GET' }
  }
};
```

**`features/config/api.auth.js`** - Authentication methods
```javascript
const auth = {
  basicAuth: { type: 'basic', username: 'user', password: 'pass' },
  bearerToken: { type: 'bearer', token: 'eyJhbGc...' },
  apiKey: { type: 'apiKey', keyName: 'X-API-Key', keyValue: 'sk_...' }
};
```

**`features/config/api.headers.js`** - Header sets
```javascript
const headers = {
  default: { 'Content-Type': 'application/json' },
  custom: { 'X-Custom-Header': 'value' }
};
```

**`features/config/api.certificates.js`** - SSL/TLS certificates
```javascript
const certificates = {
  clientCert: { cert: fs.readFileSync('cert.pem'), key: fs.readFileSync('key.pem') },
  customCA: { ca: fs.readFileSync('ca-cert.pem') }
};
```

### Other Config
**`playwright.config.js`** - Browser configuration
```javascript
use: {
  baseURL: 'https://example.com',
  headless: !process.env.HEADED,
  viewport: { width: 1280, height: 720 }
}
```

## 📦 Dependencies

- **@playwright/test** - Assertions
- **playwright** - Browser automation
- **@cucumber/cucumber** - BDD framework

## 💻 Environment Variables

```bash
BROWSER=chromium|firefox|webkit    # Browser type
HEADED=true|false                  # Show browser
PWDEBUG=1                          # Debug mode
```

## 📝 Tips & Best Practices

✅ **DO:**
- Use specific selectors (`button[data-testid='btn']` not just `button`)
- Wait after actions that load data
- Use data attributes when available
- Keep selectors in CSS or XPath, not hardcoded

❌ **DON'T:**
- Use fragile position-based XPath (`//div[1]/button[2]`)
- Skip waits for dynamic elements
- Hardcode timeouts > 5 seconds
- Mix multiple selector strategies

## 🔧 Extending the Framework

### Add New Feature File
```gherkin
# features/my-test.feature
Feature: My Test Scenario
  Scenario: Test example
    Given the user launch "localhost" in "chrome"
    When the user click on "#button"
    Then the user validates "#result" is visible
```

### Add Custom Step
```javascript
// features/step_definitions/custom.steps.js
When('I do something custom {string}', async function (param) {
  // Your code here
});
```

### Customize BasePage
```javascript
// features/pages/BasePage.js
async myCustomMethod() {
  // Custom functionality
}
```

## 📄 License

MIT

