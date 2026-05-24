# 🎯 Generic Parameterized Steps Summary

Your Playwright BDD framework now includes **40+ fully generic, parameterized step definitions**.

## ✨ What This Means

- **No config needed**: Pass selectors/XPath directly in steps
- **CSS & XPath**: Supports both selector types
- **Data attributes**: Works with `[data-testid]`, `[data-test]`, etc.
- **Reusable**: Same steps work for any page, any element
- **Simple syntax**: Easy-to-read, maintainable tests

---

## 📋 All Available Steps (40+)

### GIVEN Steps (4)
```
Given the user launch "<app>" in "<browser>"
Given the user navigates to "<url>"
Given the user is on "<page>" page
Given the user waits for <seconds> seconds
```

### WHEN Steps - Click (5)
```
When the user click on "<selector>"
When the user clicks on "<selector>"
When the user double click on "<selector>"
When the user right click on "<selector>"
When the user click on "<selector>" of "<page>" page
```

### WHEN Steps - Text Input (4)
```
When the user enters "<text>" in "<selector>"
When the user enters "<text>" in "<selector>" of "<page>" page
When the user types "<text>" in "<selector>"
When the user clears "<selector>"
```

### WHEN Steps - Form Actions (4)
```
When the user checks "<selector>"
When the user unchecks "<selector>"
When the user selects "<value>" from "<selector>"
When the user selects "<value>" in "<selector>"
```

### WHEN Steps - Mouse & Keyboard (5)
```
When the user hovers over "<selector>"
When the user hovers on "<selector>"
When the user presses "<key>" key
When the user presses "<key>"
When the user enters text "<text>"
```

### WHEN Steps - Page Navigation (4)
```
When the user refreshes the page
When the user goes back
When the user goes forward
When the user waits for <int> seconds
```

### THEN Steps - Presence (4)
```
Then the user validates "<selector>" is present
Then the user validates "<selector>" is present in the "<page>" page
Then the user validates "<selector>" is not present
Then the user validates "<selector>" is not present in the "<page>" page
```

### THEN Steps - Visibility (4)
```
Then the user validates "<selector>" is visible
Then the user validates "<selector>" is visible in the "<page>" page
Then the user validates "<selector>" is not visible
Then the user validates "<selector>" is not visible in the "<page>" page
```

### THEN Steps - Text Content (3)
```
Then the user validates "<selector>" contains text "<text>"
Then the user validates text "<text>" is in "<selector>"
Then the user validates "<selector>" text is "<exact-text>"
```

### THEN Steps - Input Value (2)
```
Then the user validates "<selector>" has value "<value>"
Then the user validates input "<selector>" has value "<value>"
```

### THEN Steps - Attributes (2)
```
Then the user validates "<selector>" has attribute "<attr>" with value "<val>"
Then the user validates "<selector>" attribute "<attr>" is "<value>"
```

### THEN Steps - Page Info (4)
```
Then the user validates the page title is "<title>"
Then the user validates the page title contains "<title>"
Then the user validates the current URL is "<url>"
Then the user validates the current URL contains "<text>"
```

### THEN Steps - Element Count (3)
```
Then the user validates "<selector>" count is <int>
Then the user validates "<selector>" count is greater than <int>
Then the user validates "<selector>" count is less than <int>
```

### AND Steps (Aliases, 9)
```
And the user click on "<selector>"
And the user click on "<selector>" of "<page>" page
And the user enters "<text>" in "<selector>"
And the user enters "<text>" in "<selector>" of "<page>" page
And the user validates "<selector>" is present
And the user validates "<selector>" is present in the "<page>" page
And the user validates "<selector>" is visible
And the user waits for <int> seconds
```

---

## 🎮 Supported Keyboard Keys

```
Enter, Tab, Escape, Space
ArrowUp, ArrowDown, ArrowLeft, ArrowRight
Backspace, Delete
Control, Shift, Alt
```

---

## 🌍 Supported Browsers

```
chrome, chromium, firefox, webkit, safari
```

---

## 📍 Selector Examples

### CSS Selectors
```javascript
input[name='email']
button[type='submit']
.btn-login
#submit-button
[data-testid='login-btn']
form#login input[name='email']
```

### XPath
```javascript
//input[@name='email']
//button[@type='submit']
//div[@class='modal']//button[1]
//a[contains(text(), 'Login')]
//button[contains(@class, 'btn')]
//span[contains(text(), 'Success')]
//input[@checked]
//div[@role='dialog']
```

### Data Attributes
```javascript
[data-testid='email']
[data-test='password']
[data-role='alert']
[data-action='submit']
```

---

## 🔥 Complete Real-World Scenario

```gherkin
Feature: User Registration and Login

  Scenario: Complete user workflow
    Given the user launch "localhost" in "chrome"
    
    # Navigate to signup
    When the user click on "//a[@href='/signup']"
    And the user waits for 1 seconds
    
    # Fill signup form
    When the user enters "John Doe" in "[data-testid='full-name']"
    And the user enters "john@example.com" in "input[name='email']"
    And the user enters "Password@123" in "//input[@name='password']"
    And the user enters "Password@123" in "//input[@name='confirm-password']"
    And the user checks "//input[@name='terms']"
    And the user click on "button[type='submit']"
    And the user waits for 2 seconds
    
    # Validate signup success
    Then the user validates "//div[@class='success']" is visible
    And the user validates "//h2" contains text "Account Created"
    And the user validates the current URL contains "/verification"
    
    # Logout
    When the user click on "[data-test='logout-btn']"
    And the user waits for 1 seconds
    
    # Login with new account
    When the user enters "john@example.com" in "[data-test='email']"
    And the user enters "Password@123" in "[data-test='password']"
    And the user check "//input[@name='remember-me']"
    And the user click on "//button[contains(text(), 'Sign In')]"
    And the user waits for 2 seconds
    
    # Validate login and profile
    Then the user validates the page title contains "Dashboard"
    And the user validates "//h1" contains text "Welcome, John"
    And the user validates "//span[@class='username']" contains text "john@example.com"
    And the user validates "//a[@href='/profile']" is visible
```

---

## 📂 Project Files

```
features/
├── step_definitions/
│   └── generic.steps.js          ← 40+ parameterized steps
├── support/
│   └── hooks.js                  ← Browser setup/teardown
├── pages/
│   └── BasePage.js               ← 20+ generic methods
├── config/
│   ├── urls.js                   ← Application URLs
│   └── locators.js               ← Optional: centralized selectors
└── *.feature                     ← Feature files (GDD)

Documentation/
├── README.md                     ← Main guide
├── GENERIC_PARAMETERIZED_STEPS.md    ← Complete reference
├── GENERIC_STEPS_CHEATSHEET.md       ← Quick reference
```

---

## ▶️ Running Tests

```bash
# All tests
npm test

# See browser
npm run test:headed

# Debug mode
npm run test:debug

# Specific browser
npm run test:firefox
npm run test:webkit

# Specific feature
npx cucumber-js features/complete-ecommerce-journey.feature
```
$env:HEADED="true"; npx cucumber-js features/complete-ecommerce-journey.feature --tags "@run_Parallel"
---

## 🎓 Key Concepts

### 1. **No Locator Config Needed**
```gherkin
# Direct - pass selector in step (recommended)
When the user click on "button[data-test='login']"
```

### 2. **Mix CSS & XPath**
```gherkin
When the user enters "test" in "input[name='email']"
And the user enters "pass" in "//input[@name='password']"
```

### 3. **Wait for Dynamic Content**
```gherkin
When the user click on "//button[@id='load']"
And the user waits for 2 seconds
Then the user validates "//div[@class='results']" is visible
```

### 4. **Validate Everything**
```gherkin
Then the user validates "//button[@id='submit']" is present
And the user validates "//button[@id='submit']" has attribute "disabled" with value ""
And the user validates "//span[@class='count']" contains text "5"
And the user validates "[data-testid='email']" has value "test@example.com"
```

---

## 💡 Best Practices

✅ **DO:**
- Use specific selectors with attributes
- Use `[data-testid]` when available
- Wait after actions that load data
- Combine related assertions

❌ **DON'T:**
- Use fragile position XPath: `//div[1]/button[2]`
- Skip waits for dynamic elements
- Use overly broad selectors
- Test multiple scenarios in one step

---

## 📞 Need Help?

- See **[GENERIC_PARAMETERIZED_STEPS.md](./GENERIC_PARAMETERIZED_STEPS.md)** for complete guide
- See **[GENERIC_STEPS_CHEATSHEET.md](./GENERIC_STEPS_CHEATSHEET.md)** for quick reference
- Check **[complete-ecommerce-journey.feature](./features/complete-ecommerce-journey.feature)** for real examples

Happy Testing! 🎉
