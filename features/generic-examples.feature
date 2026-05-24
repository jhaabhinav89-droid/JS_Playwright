Feature: Generic Parameterized Steps Examples

  Scenario: Launch browser and validate element
    Given the user launch "google" in "chrome"
    And the user waits for 1 seconds
    Then the user validates "input[name='q']" is present
    And the user validates "button[name='btnK']" is visible

  Scenario: Search on Google using CSS selector
    Given the user launch "google" in "chromium"
    When the user enters "Playwright testing" in "input[name='q']"
    And the user click on "button[name='btnK']"
    And the user waits for 2 seconds
    Then the user validates "//div[@data-sokoban-container]" is present
    And the user validates the current URL contains "q=Playwright"

  Scenario: Fill form with XPath selectors
    Given the user launch "localhost" in "firefox"
    When the user enters "john@example.com" in "//input[@name='username']"
    And the user enters "SecurePass123" in "//input[@name='password']"
    And the user click on "//button[@type='submit']"
    And the user waits for 2 seconds
    Then the user validates "//h1[contains(text(),'Welcome')]" is present

  Scenario: Form interactions - checkboxes and dropdowns
    Given the user launch "localhost" in "chrome"
    When the user enters "testuser" in "[data-testid='email']"
    And the user enters "password123" in "[data-testid='password']"
    And the user checks "//input[@type='checkbox'][@name='remember']"
    And the user click on "//button[@class='btn-login']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='dashboard']" is visible

  Scenario: Text validation with XPath and CSS
    Given the user launch "localhost" in "chromium"
    Then the user validates "//h1[@id='page-title']" text is "Welcome to Login"
    And the user validates "//p[@class='subtitle']" contains text "Please enter your credentials"

  Scenario: Input value validation
    Given the user launch "localhost" in "chrome"
    When the user enters "admin" in "#username"
    And the user enters "admin123" in "#password"
    Then the user validates "#username" has value "admin"
    And the user validates "#password" has value "admin123"

  Scenario: Element count validation
    Given the user launch "google" in "chromium"
    When the user enters "test" in "input[name='q']"
    And the user click on "button[name='btnK']"
    And the user waits for 2 seconds
    Then the user validates "//div[@class='g']" count is greater than 5

  Scenario: Attribute validation
    Given the user launch "localhost" in "chrome"
    Then the user validates "//a[@id='logout-btn']" has attribute "href" with value "/logout"
    And the user validates "//input[@name='disabled-field']" has attribute "disabled" with value ""

  Scenario: Element visibility check
    Given the user launch "localhost" in "chromium"
    When the user click on "//button[@data-toggle='modal']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='modal']" is visible
    And the user validates "//div[@class='hidden-element']" is not visible

  Scenario: Navigation and keyboard actions
    Given the user launch "google" in "firefox"
    When the user enters "Playwright" in "input[name='q']"
    And the user presses "Enter"
    And the user waits for 2 seconds
    Then the user validates the current URL contains "q=Playwright"
    When the user goes back
    Then the user validates "input[name='q']" has value "Playwright"

  Scenario: Hover and context menu
    Given the user launch "localhost" in "chrome"
    When the user hovers over "//div[@class='menu-item']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='submenu']" is visible
    When the user right click on "//span[@class='profile-icon']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='context-menu']" is present

  Scenario: Clear input field
    Given the user launch "localhost" in "chromium"
    When the user enters "test text" in "//textarea[@id='message']"
    And the user clears "//textarea[@id='message']"
    Then the user validates "//textarea[@id='message']" has value ""

  Scenario: Select dropdown option
    Given the user launch "localhost" in "chrome"
    When the user selects "USA" from "//select[@name='country']"
    And the user selects "New York" from "#state-dropdown"
    And the user click on "//button[@type='submit']"
    And the user waits for 1 seconds
    Then the user validates "//div[@class='success-message']" is visible

  Scenario: Double click action
    Given the user launch "localhost" in "firefox"
    When the user double click on "//div[@data-editable='true']"
    And the user waits for 1 seconds
    Then the user validates "//input[@data-editing='true']" is present

  Scenario: Page title and URL validation
    Given the user launch "localhost" in "chrome"
    Then the user validates the page title is "Login"
    And the user validates the current URL contains "/login"
    When the user click on "//a[@href='/home']"
    And the user waits for 2 seconds
    Then the user validates the page title contains "Home"
    And the user validates the current URL is "http://localhost:3000/home"

  Scenario: Complex XPath expressions
    Given the user launch "localhost" in "chromium"
    When the user enters "search term" in "//input[contains(@class, 'search-field')]"
    And the user click on "//button[contains(@class, 'btn') and contains(@class, 'primary')]"
    And the user waits for 2 seconds
    Then the user validates "//div[@class='results']/p[contains(text(), 'results found')]" is present
    And the user validates "//div[@class='filter']/input[@checked]" is visible

  Scenario: Type text character by character
    Given the user launch "localhost" in "chrome"
    When the user types "slow typing test" in "//input[@id='slow-input']"
    And the user waits for 1 seconds
    Then the user validates "//input[@id='slow-input']" has value "slow typing test"

  Scenario: Refresh page
    Given the user launch "localhost" in "firefox"
    When the user refreshes the page
    And the user waits for 1 seconds
    Then the user validates "//div[@class='content']" is present

