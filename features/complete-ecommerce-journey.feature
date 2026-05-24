@run_Parallel
Feature: Complete E-Commerce User Journey

  Background:
    Given the user launch "google" in "chrome"
    And the user waits for 1 seconds

  Scenario: User Registration and Login
    # Navigate to signup
    And the user click on "//textarea[@id='APjFqb']" of "google" page
    And the user enters "Playwright" in "//textarea[@id='APjFqb']" of "google" page
    And the user waits for 1 seconds
And the user click on "//input[@name='btnK']" of "google" page
And the user click on "(//h3[contains(text(),'Playwright: Fast and reliable end-to-end testing f')])[1]" of "google" page
And the user validates "//a[normalize-space()='API']" is visible in the "playwright.dev" page


  Scenario: E-Commerce Product Navigation
    # Navigate to signup
    And the user click on "//textarea[@id='APjFqb']" of "google" page
    And the user enters "Playwright" in "//textarea[@id='APjFqb']" of "google" page
    And the user waits for 1 seconds
And the user click on "//input[@name='btnK']" of "google" page
# And the user click on "(//h3[contains(text(),'Playwright: Fast and reliable end-to-end testing f')])[1]" of "google" page
# And the user validates "//a[normalize-space()='API']" is visible in the "playwright.dev" page

