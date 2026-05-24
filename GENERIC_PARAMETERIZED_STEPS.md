# Generic Parameterized Steps - Complete Guide

## 🎯 Overview

All step definitions are **100% parameterized and generic**. You pass the locator/XPath directly in each step—no configuration needed. Works with:
- ✅ CSS Selectors: `input[name='username']`, `.btn-login`, `#submit`
- ✅ XPath: `//input[@name='username']`, `//button[@type='submit']`
- ✅ Data attributes: `[data-testid='email']`, `[data-test='button']`
- ✅ Any Playwright selector

---

## 📚 Complete Step Reference

### **GIVEN Steps - Setup**

```gherkin
Given the user launch "google" in "chrome"
Given the user launch "localhost" in "firefox"
Given the user navigates to "https://example.com"
Given the user is on "home" page
Given the user waits for 2 seconds
```

**Supported browsers:** `chrome`, `chromium`, `firefox`, `webkit`, `safari`

---

### **WHEN Steps - Click Actions**

```gherkin
When the user click on "button[type='submit']"
When the user click on "//button[@type='submit']" of "login" page
When the user clicks on "//a[@href='/home']"
When the user double click on "//div[@data-editable='true']"
When the user right click on "//span[@class='menu']"
```

---

### **WHEN Steps - Text Input**

```gherkin
When the user enters "john@example.com" in "input[name='email']"
When the user enters "password123" in "//input[@name='password']" of "login" page
When the user enters "text" in "[data-testid='input-field']"
When the user types "slow typing" in "#slow-input"
When the user clears "//textarea[@id='message']"
```

**Difference:**
- `enters` = fill (clears existing text first)
- `types` = type character by character (slower, more realistic)

---

### **WHEN Steps - Form Actions**

```gherkin
When the user checks "//input[@type='checkbox'][@name='remember']"
When the user unchecks "input[type='checkbox'][name='terms']"
When the user selects "USA" from "//select[@name='country']"
When the user selects "New York" from "#state-dropdown"
```

---

### **WHEN Steps - Mouse & Keyboard**

```gherkin
When the user hovers over "//div[@class='menu-item']"
When the user hovers on "#dropdown-trigger"
When the user presses "Enter" key
When the user presses "Tab"
When the user presses "Escape"
```

---

### **WHEN Steps - Page Navigation**

```gherkin
When the user refreshes the page
When the user goes back
When the user goes forward
When the user waits for 3 seconds
```

---

### **THEN Steps - Element Presence**

```gherkin
Then the user validates "input[name='username']" is present
Then the user validates "//div[@class='error']" is not present
Then the user validates "//button[@id='logout']" is visible
Then the user validates ".hidden-element" is not visible
```

---

### **THEN Steps - Text Content**

```gherkin
Then the user validates "//h1" contains text "Welcome"
Then the user validates "#error-msg" contains text "Invalid credentials"
Then the user validates "//p[@class='title']" text is "Exact Text"
Then the user validates text "Success" is in "//div[@class='message']"
```

---

### **THEN Steps - Input Value**

```gherkin
Then the user validates "input[name='email']" has value "john@example.com"
Then the user validates "//input[@id='password']" has value "password123"
Then the user validates input "[data-testid='field']" has value "test value"
```

---

### **THEN Steps - Attributes**

```gherkin
Then the user validates "//a[@id='logout']" has attribute "href" with value "/logout"
Then the user validates "//input[@id='disabled']" has attribute "disabled" with value ""
Then the user validates "button.submit" attribute "class" is "submit active"
```

---

### **THEN Steps - Page Info**

```gherkin
Then the user validates the page title is "Login Page"
Then the user validates the page title contains "Admin"
Then the user validates the current URL is "http://localhost:3000/home"
Then the user validates the current URL contains "/dashboard"
```

---

### **THEN Steps - Element Count**

```gherkin
Then the user validates "//div[@class='item']" count is 5
Then the user validates ".search-result" count is greater than 10
Then the user validates "//li[@class='nav-item']" count is less than 20
```

---

### **AND Steps** (Continue previous context)

```gherkin
And the user click on "//button[@id='next']"
And the user enters "test" in "#search"
And the user validates "//div[@class='results']" is present
And the user waits for 2 seconds
```

---

## 🔥 Real-World Examples

### **Example 1: Login Flow**
```gherkin
Scenario: User login with valid credentials
  Given the user launch "localhost" in "chrome"
  When the user enters "john@example.com" in "input[name='email']"
  And the user enters "SecurePass123" in "//input[@name='password']"
  And the user click on "//button[@type='submit']"
  And the user waits for 2 seconds
  Then the user validates "//div[@class='dashboard']" is visible
  And the user validates the page title contains "Dashboard"
```

### **Example 2: Search Functionality**
```gherkin
Scenario: Search and validate results
  Given the user launch "google" in "firefox"
  When the user enters "Playwright" in "input[name='q']"
  And the user presses "Enter" key
  And the user waits for 2 seconds
  Then the user validates the current URL contains "q=Playwright"
  And the user validates "//div[@class='g']" count is greater than 5
```

### **Example 3: Form with Multiple Fields**
```gherkin
Scenario: Fill registration form
  Given the user launch "localhost" in "chromium"
  When the user enters "John Doe" in "//input[@name='fullname']"
  And the user enters "john@example.com" in "[data-testid='email']"
  And the user enters "password123" in "#password"
  And the user selects "USA" from "//select[@name='country']"
  And the user checks "//input[@type='checkbox'][@name='terms']"
  And the user click on "//button[contains(text(), 'Register')]"
  And the user waits for 2 seconds
  Then the user validates "//div[@class='success']" contains text "Registration successful"
```

### **Example 4: Complex XPath Navigation**
```gherkin
Scenario: Navigate with complex XPath
  Given the user launch "localhost" in "chrome"
  When the user click on "//div[contains(@class, 'menu')]//a[@href='/profile']"
  And the user click on "//button[contains(@class, 'btn') and contains(@class, 'primary')]"
  And the user waits for 1 seconds
  Then the user validates "//h2[contains(text(), 'Profile')]" is present
  And the user validates "//input[contains(@class, 'form-control')]" count is greater than 3
```

### **Example 5: Hover and Context Menu**
```gherkin
Scenario: Hover and interact with submenu
  Given the user launch "localhost" in "firefox"
  When the user hovers over "//nav[@class='navbar']//a[text()='Products']"
  And the user waits for 1 seconds
  Then the user validates "//div[@class='submenu']" is visible
  When the user click on "//a[@data-submenu-item='electronics']"
  Then the user validates the current URL contains "/products/electronics"
```

---

## 💡 Tips & Best Practices

### ✅ DO:
- **Be specific with selectors:**
  ```gherkin
  Good:  When the user click on "button[data-testid='login-btn']"
  Bad:   When the user click on "button"
  ```

- **Use data attributes when possible:**
  ```gherkin
  When the user click on "[data-testid='submit-button']"
  When the user enters "admin" in "[data-test='username']"
  ```

- **Use meaningful XPath:**
  ```gherkin
  Good:  "//button[@id='submit']"
  Bad:   "//div/div/button"
  ```

- **Wait for elements:**
  ```gherkin
  When the user click on "//button[@id='load-more']"
  And the user waits for 2 seconds
  Then the user validates "//div[@class='new-items']" is present
  ```

### ❌ DON'T:
- Use fragile XPath with position:
  ```gherkin
  Bad: "//div[1]/button[2]" ❌
  Good: "//div[@class='container']//button[@type='submit']" ✅
  ```

- Hard-code long waits:
  ```gherkin
  Bad: "When the user waits for 10 seconds" ❌
  Good: Wait only as needed
  ```

- Mix locator types in scenarios:
  ```gherkin
  Bad: Mix CSS and XPath randomly ❌
  Good: Use consistent selector style per scenario ✅
  ```

---

## 🎮 Keyboard Keys Supported

```gherkin
When the user presses "Enter" key
When the user presses "Tab" key
When the user presses "Escape" key
When the user presses "Space" key
When the user presses "ArrowUp" key
When the user presses "ArrowDown" key
When the user presses "ArrowLeft" key
When the user presses "ArrowRight" key
When the user presses "Backspace" key
When the user presses "Delete" key
When the user presses "Control" key
When the user presses "Shift" key
When the user presses "Alt" key
```

---

## 📱 Browser Types

```gherkin
Given the user launch "app" in "chrome"      # Chromium/Chrome
Given the user launch "app" in "chromium"    # Chromium
Given the user launch "app" in "firefox"     # Firefox
Given the user launch "app" in "webkit"      # Safari (WebKit)
Given the user launch "app" in "safari"      # Safari alias
```

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# Specific browser
npm run test:firefox
npm run test:webkit

# With specific feature
npx cucumber-js features/generic-examples.feature
```

---

## 📊 Environment Variables

```bash
# Browser type
BROWSER=firefox npm test

# Headed mode
HEADED=true npm test

# Debug mode
PWDEBUG=1 npm test

# Combine options
BROWSER=firefox HEADED=true npm test
```

---

## 🔍 Locator Strategies Comparison

| Strategy | Example | Best For |
|----------|---------|----------|
| **ID** | `#submit-btn` | Unique elements |
| **Class** | `.btn-primary` | Styled elements |
| **CSS Selector** | `button[type='submit']` | Complex selections |
| **XPath** | `//button[@type='submit']` | Complex DOM traversal |
| **Data Attribute** | `[data-testid='btn']` | Test-specific selectors |

---

## 🚀 Quick Copy-Paste Examples

```gherkin
# Login
Given the user launch "localhost" in "chrome"
When the user enters "user@test.com" in "[data-testid='email']"
And the user enters "password123" in "[data-testid='password']"
And the user click on "button[type='submit']"
Then the user validates "//div[@class='dashboard']" is visible

# Search
Given the user launch "google" in "chromium"
When the user enters "test query" in "input[name='q']"
And the user presses "Enter" key
And the user waits for 2 seconds
Then the user validates "//div[@class='g']" count is greater than 0

# Form Validation
When the user enters "John" in "#first-name"
And the user enters "Doe" in "#last-name"
And the user selects "USA" from "#country"
And the user click on "//button[text()='Submit']"
Then the user validates "//div[contains(@class, 'success')]" is visible
```
