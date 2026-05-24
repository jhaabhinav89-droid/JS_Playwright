@run_Parallel1
Feature: Dashboard Navigation
  As a logged-in user
  I want to navigate the dashboard
  So that I can access different features

  Background:
    Given I navigate to the login page
    When I login with username "testuser" and password "testpass"
    Then I should see the dashboard

  Scenario: Navigate to different menu items
    When I navigate to menu item "profile"
    Then I should see the profile page

  Scenario: Logout from dashboard
    When I click the logout button
    Then I should see the login page

