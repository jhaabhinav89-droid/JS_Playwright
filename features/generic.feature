Feature: Generic BDD Test Examples
  Demonstrate the use of generic parameterized steps

  Scenario: Launch browser and navigate
    Given the user launch "google" in "chrome"
    When the user waits for 2 seconds
    Then the user validates "searchInput" is present in the "google" page

  Scenario: Fill form and validate
    Given the user launch "localhost" in "chromium"
    When the user click on "usernameInput" of "login" page
    And the user enters "testuser" in "usernameInput" of "login" page
    And the user enters "password123" in "passwordInput" of "login" page
    And the user click on "loginButton" of "login" page
    And the user waits for 3 seconds
    Then the user validates "mainContent" is present in the "home" page
    And the user validates "welcomeMessage" is visible in the "home" page

  Scenario: Using direct XPath/CSS selectors
    Given the user launch "localhost" in "firefox"
    When the user enters "admin" in "//input[@name='username']" of "login" page
    And the user enters "admin123" in "[name='password']" of "login" page
    And the user click on "//button[@type='submit']" of "login" page
    Then the user validates "//h1" is present in the "home" page
    And the user validates "//h1" contains text "Welcome"

  Scenario: Multiple validations
    Given the user launch "google" in "chromium"
    When the user enters "Playwright" in "searchInput" of "google" page
    And the user click on "searchButton" of "google" page
    And the user waits for 3 seconds
    Then the user validates "searchResults" count is greater than 0
    And the user validates the current URL contains "q=Playwright"

  Scenario: Form interactions
    Given the user navigates to "localhost"
    When the user click on "usernameInput" of "login" page
    And the user enters "john" in "usernameInput" of "login" page
    And the user checks "rememberMeCheckbox" of "login" page
    And the user click on "loginButton" of "login" page
    Then the user validates "userGreeting" is visible in the "home" page

  Scenario: Text validation
    Given the user is on "home" page
    When the user waits for 1 seconds
    Then the user validates "pageTitle" contains text "Welcome"
    And the user validates "userGreeting" has value "John Doe"

  Scenario: Navigation and refresh
    Given the user launch "localhost" in "chromium"
    When the user refreshes the page
    And the user waits for 2 seconds
    Then the user validates the page title is "Login"
    And the user validates the current URL contains "login"

