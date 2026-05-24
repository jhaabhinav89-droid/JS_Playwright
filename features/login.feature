@run_Parallel1
Feature: User Login
  As a user
  I want to login to the application
  So that I can access my account

  Background:
    Given I navigate to the login page

  Scenario: Successful login with valid credentials
    When I login with username "validuser" and password "password123"
    Then I should see the dashboard
    And I should see the welcome message

  Scenario: Failed login with invalid credentials
    When I enter username "invaliduser"
    And I enter password "wrongpassword"
    And I click the login button
    Then I should see an error message

  Scenario Outline: Login with different credentials
    When I login with username "<username>" and password "<password>"
    Then I should see the dashboard

    Examples:
      | username  | password     |
      | user1     | pass123      |
      | user2     | password456  |
      | testuser  | test@123     |

