# Generic Parameterized Step Definitions Guide

## Overview

The framework includes **40+ generic, parameterized step definitions** that work with any locator, page, or element. You don't need to write new steps for each page—use the existing generic ones.

## Configuration Files

### 1. `features/config/locators.js`
Centralized locator repository mapping page names to element selectors.

```javascript
const locators = {
  login: {
    usernameInput: 'input[name="username"]',
    passwordInput: 'input[name="password"]',
    loginButton: 'button[type="submit"]',
    // ... more selectors
  },
  home: {
    welcomeMessage: '.welcome',
    userGreeting: '.user-greeting',
    // ... more selectors
  }
};
```

### 2. `features/config/urls.js`
Application and endpoint URLs.

```javascript
const urls = {
  google: 'https://www.google.com',
  localhost: 'http://localhost:3000',
  login: '/login',
  home: '/home'
};
```

## Usage Examples

### Launch Browser
```gherkin
Given the user launch "google" in "chrome"
Given the user launch "localhost" in "firefox"
```

**Supported browsers:** `chrome`, `chromium`, `firefox`, `webkit`, `safari`

---

### Navigate to URLs
```gherkin
Given the user navigates to "localhost"
Given the user is on "home" page
```

---

### Click Actions
```gherkin
When the user click on "loginButton" of "login" page
When the user click on "//button[@type='submit']" of "login" page
When the user double clicks on "submitButton" of "form" page
When the user right clicks on "contextMenu" of "page" page
```

---

### Text Input
```gherkin
When the user enters "john@example.com" in "emailInput" of "login" page
When the user types "password123" in "passwordInput" of "login" page
When the user enters "search term" in "//input[@id='search']" of "home" page
```

**Difference:**
- `enters` = fill (clears existing text first)
- `types` = type character by character

---

### Form Interactions
```gherkin
When the user checks "rememberMeCheckbox" of "login" page
When the user unchecks "termsCheckbox" of "signup" page
When the user selects "USA" from "countryDropdown" of "form" page
When the user clears "emailInput" of "login" page
```

---

### Hover & Keyboard
```gherkin
When the user hovers over "menuItem" of "navbar" page
When the user presses "Enter" key
When the user presses "Tab" key
When the user presses "Escape" key
```

---

### Page Navigation
```gherkin
When the user refreshes the page
When the user goes back
When the user goes forward
When the user waits for 3 seconds
```

---

### Validations - Element Presence
```gherkin
Then the user validates "loginButton" is present in the "login" page
Then the user validates "errorMessage" is not present in the "login" page
Then the user validates "welcomeMessage" is visible in the "home" page
Then the user validates "hiddenElement" is not visible in the "page" page
```

---

### Validations - Text Content
```gherkin
Then the user validates "pageTitle" contains text "Welcome"
Then the user validates "errorMsg" contains text "Invalid credentials"
```

---

### Validations - Input Values
```gherkin
Then the user validates "emailInput" has value "john@example.com"
Then the user validates "nameField" has value "John Doe"
```

---

### Validations - Attributes
```gherkin
Then the user validates "submitButton" has attribute "disabled" with value "true"
Then the user validates "link" has attribute "href" with value "/home"
```

---

### Validations - Page Info
```gherkin
Then the user validates the page title is "Login"
Then the user validates the current URL contains "example.com"
Then the user validates "resultsContainer" count is 5
```

---

## Using Locators from Config vs Direct Selectors

### Using Config (Recommended)
```gherkin
When the user enters "admin" in "usernameInput" of "login" page
```
- Looks up selector in `locators.js` under `login` page
- If `usernameInput` exists in config, uses that selector
- Reusable across multiple scenarios

### Using Direct Selectors
```gherkin
When the user enters "admin" in "//input[@name='username']" of "login" page
When the user enters "admin" in "[name='username']" of "login" page
```
- Uses the selector exactly as provided
- Works with both CSS and XPath selectors
- Useful for ad-hoc testing

### How Resolution Works
1. Framework checks if locator exists in the config for the given page
2. If found → uses config value
3. If not found → uses provided locator as-is (direct selector)

---

## Complete Example Scenario

```gherkin
Feature: User Registration Flow

  Scenario: User registers with valid credentials
    Given the user launch "localhost" in "chrome"
    When the user waits for 1 seconds
    And the user click on "registerLink" of "login" page
    And the user enters "John Doe" in "fullNameInput" of "register" page
    And the user enters "john@example.com" in "emailInput" of "register" page
    And the user enters "SecurePass123!" in "passwordInput" of "register" page
    And the user enters "SecurePass123!" in "confirmPasswordInput" of "register" page
    And the user checks "termsCheckbox" of "register" page
    And the user click on "registerButton" of "register" page
    And the user waits for 2 seconds
    Then the user validates "successMessage" is visible in the "register" page
    And the user validates "successMessage" contains text "Registration successful"
    And the user validates the current URL contains "confirmation"
```

---

## Adding New Locators

1. Open `features/config/locators.js`
2. Add your page and selectors:

```javascript
const locators = {
  // ... existing pages ...
  checkout: {
    cartIcon: '.cart-icon',
    proceedButton: '//button[@data-test="proceed"]',
    paymentInput: '#payment-method',
    submitOrder: 'button.submit-order'
  }
};
```

3. Use in features:

```gherkin
When the user click on "proceedButton" of "checkout" page
And the user enters "visa" in "paymentInput" of "checkout" page
And the user click on "submitOrder" of "checkout" page
```

---

## Adding New URLs

1. Open `features/config/urls.js`
2. Add application or endpoint:

```javascript
const urls = {
  // ... existing URLs ...
  myapp: 'https://myapp.com',
  checkout: '/checkout',
  payment: '/payment'
};
```

3. Use in features:

```gherkin
Given the user launch "myapp" in "chrome"
Given the user navigates to "checkout"
```

---

## Tips & Best Practices

✅ **DO:**
- Keep locators in config for reusability
- Use page names consistently
- Use meaningful locator names (`loginButton` not `btn1`)
- Combine steps logically for readability

❌ **DON'T:**
- Hardcode selectors in feature files (use config)
- Mix CSS and XPath for the same element
- Create redundant locator names

---

## Available Step Keywords

- `Given` - Setup (launch browser, navigate)
- `When` - Actions (click, enter text, select)
- `Then` - Assertions (validate presence, text, URL)
- `And` - Continue previous step type

All steps are case-sensitive for locator and page names.
