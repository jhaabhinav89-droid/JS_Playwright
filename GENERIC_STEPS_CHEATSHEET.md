# Generic Parameterized Steps - Quick Reference

## 🚀 Launch & Navigate
```gherkin
Given the user launch "<app>" in "<browser>"
Given the user navigates to "<url>"
Given the user is on "<page>" page
Given the user waits for <seconds> seconds
```

## 🖱️ Click Actions
```gherkin
When the user click on "<selector>"
When the user clicks on "<selector>"
When the user double click on "<selector>"
When the user right click on "<selector>"
```

## ⌨️ Text Input
```gherkin
When the user enters "<text>" in "<selector>"
When the user types "<text>" in "<selector>"
When the user clears "<selector>"
```

## ☑️ Form Actions
```gherkin
When the user checks "<selector>"
When the user unchecks "<selector>"
When the user selects "<value>" from "<selector>"
```

## 🖱️ Mouse & Keyboard
```gherkin
When the user hovers over "<selector>"
When the user presses "<key>" key
When the user refreshes the page
When the user goes back
When the user goes forward
```

## ✅ Validations - Presence
```gherkin
Then the user validates "<selector>" is present
Then the user validates "<selector>" is not present
Then the user validates "<selector>" is visible
Then the user validates "<selector>" is not visible
```

## 📝 Validations - Content
```gherkin
Then the user validates "<selector>" contains text "<text>"
Then the user validates "<selector>" has value "<value>"
Then the user validates "<selector>" text is "<exact-text>"
```

## 📊 Validations - Attributes
```gherkin
Then the user validates "<selector>" has attribute "<attr>" with value "<val>"
Then the user validates "<selector>" attribute "<attr>" is "<value>"
```

## 🌐 Validations - Page
```gherkin
Then the user validates the page title is "<title>"
Then the user validates the page title contains "<title>"
Then the user validates the current URL is "<url>"
Then the user validates the current URL contains "<text>"
Then the user validates "<selector>" count is <number>
Then the user validates "<selector>" count is greater than <number>
Then the user validates "<selector>" count is less than <number>
```

---

## 📍 Selector Examples

### CSS Selectors
```gherkin
When the user click on "button[type='submit']"
When the user enters "admin" in "input[name='username']"
When the user click on ".btn-login"
When the user click on "#submit-button"
When the user enters "text" in "[data-testid='email']"
```

### XPath
```gherkin
When the user click on "//button[@type='submit']"
When the user enters "admin" in "//input[@name='username']"
When the user click on "//div[@class='modal']//button[1]"
When the user click on "//a[contains(text(), 'Login')]"
When the user click on "//button[contains(@class, 'btn')]"
```

### Mixed
```gherkin
When the user click on "[data-testid='login-btn']"
When the user click on "//div[@role='dialog']"
When the user enter "test" in "form#login input[name='email']"
```

---

## 🔥 Complete Scenario Example

```gherkin
Feature: User Login

  Scenario: Successful login with valid credentials
    Given the user launch "localhost" in "chrome"
    When the user enters "john@example.com" in "input[name='email']"
    And the user enters "password123" in "//input[@name='password']"
    And the user click on "button[type='submit']"
    And the user waits for 2 seconds
    Then the user validates "//div[@class='dashboard']" is visible
    And the user validates the page title contains "Dashboard"
    And the user validates "//h1" contains text "Welcome"

  Scenario: Search functionality
    Given the user launch "google" in "firefox"
    When the user enters "Playwright" in "input[name='q']"
    And the user presses "Enter" key
    And the user waits for 2 seconds
    Then the user validates the current URL contains "q=Playwright"
    And the user validates "//div[@class='g']" count is greater than 5

  Scenario: Form with dropdowns
    Given the user launch "localhost" in "chromium"
    When the user enters "John Doe" in "#fullname"
    And the user selects "USA" from "#country"
    And the user selects "New York" from "[name='state']"
    And the user checks "//input[@name='newsletter']"
    And the user click on "//button[@class='btn-submit']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='success']" is present
    And the user validates "//p[contains(text(), 'Thank you')]" is visible
```

---

## 🎮 Keyboard Keys

```gherkin
When the user presses "Enter" key
When the user presses "Tab" key
When the user presses "Escape" key
When the user presses "Space" key
When the user presses "ArrowUp" key
When the user presses "ArrowDown" key
When the user presses "Delete" key
When the user presses "Backspace" key
```

---

## 🌍 Supported Browsers

```gherkin
Given the user launch "google" in "chrome"      # Chromium
Given the user launch "google" in "firefox"     # Firefox
Given the user launch "google" in "webkit"      # Safari
Given the user launch "google" in "chromium"    # Chromium
Given the user launch "google" in "safari"      # Safari alias
```

---

## 💡 Tips

- ✅ Use `CSS selectors` for simple, unique elements
- ✅ Use `XPath` for complex DOM traversal
- ✅ Use `data-testid` attributes for reliable selectors
- ✅ Always wait after actions that load data
- ✅ Use `contains()` in XPath for partial matching
- ❌ Avoid position-based XPath like `//div[1]/button[2]`
- ❌ Avoid overly complex selectors

