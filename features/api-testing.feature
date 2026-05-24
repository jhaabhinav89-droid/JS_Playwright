@run_Parallel1
Feature: Generic API Testing Examples

  Scenario: Basic GET request
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts"
    Then the user validates response status is 200
    And the user validates response body is an array
    And the user validates response body array length is greater than 0

  Scenario: GET request with query parameters
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts" with query params:
      | _start | 0  |
      | _limit | 5  |
    Then the user validates response status is 200
    And the user validates response body is an array
    And the user validates response body array length is 5

  Scenario: GET single resource with path parameter
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response status is 200
    And the user validates response body contains "id"
    And the user validates response field "id" equals "1"
    And the user validates response field "title" exists

  Scenario: POST request with JSON body
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a POST request to "createPost" with JSON:
      """
      {
        "title": "Test Post",
        "body": "This is a test post",
        "userId": 1
      }
      """
    Then the user validates response status is 201
    And the user validates response body contains "id"
    And the user validates response field "title" equals "Test Post"
    And the user validates response field "userId" equals "1"

  Scenario: Extract and store response value
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a POST request to "createPost" with JSON:
      """
      {
        "title": "New Post",
        "body": "Post body",
        "userId": 1
      }
      """
    Then the user extracts "id" from response and stores as "postId"
    And the user stores value "101" as "postId"

  Scenario: PUT request with path parameter
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a PUT request to "updatePost" with path params and body:
      | id   | 1                          |
      | body | {"title": "Updated Title"} |
    Then the user validates response status is 200
    And the user validates response field "title" equals "Updated Title"

  Scenario: DELETE request
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a DELETE request to "deletePost" with path params:
      | id | 1 |
    Then the user validates response status is 200

  Scenario: Validate response headers
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts"
    Then the user validates response status is 200
    And the user validates response header "content-type" exists

  Scenario: Basic Authentication
    Given the user initializes API client for "localhost" with "basicAuth" authentication
    When the user makes a GET request to "getProfile"
    Then the user validates response status is 200
    And the user validates response status is 401

  Scenario: Bearer Token Authentication
    Given the user initializes API client for "localhost" with "bearerToken" authentication
    When the user makes a GET request to "getProfile"
    Then the user validates response status is 200
    And the user validates response status is 401

  Scenario: API Key Authentication
    Given the user initializes API client for "localhost" with "apiKey" authentication
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200
    And the user validates response status is 403

  Scenario: Login and use token for subsequent request
    Given the user initializes API client for "localhost"
    When the user makes a POST request to "login" with JSON:
      """
      {
        "email": "user@example.com",
        "password": "password123"
      }
      """
    Then the user validates response status is 200
    And the user extracts "token" from response and stores as "authToken"
    When the user sets authorization token "stored_token_value"
    And the user makes a GET request to "getProfile"
    Then the user validates response status is 200

  Scenario: Validate response array field
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts"
    Then the user validates response body is an array
    And the user validates response body array length is greater than 0

  Scenario: Validate multiple response fields
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response body contains keys:
      | userId |
      | id     |
      | title  |
      | body   |

  Scenario: Validate response field with regex
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response field "title" matches regex "^[a-zA-Z0-9\\s]+$"

  Scenario: Validate response status range
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts"
    Then the user validates response status is between 200 and 299

  Scenario: Validate response field not null
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response field "id" is not null
    And the user validates response field "title" is not null

  Scenario: Custom Request with specific method
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a "OPTIONS" request to "getPosts"
    Then the user validates response status is between 200 and 299
    And the user validates response status is 405

  Scenario: Mutual TLS Authentication with Certificates
    Given the user initializes API client for "localhost" with "basicAuth" auth and "clientCert" certificate
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200
    And the user validates response status is 401

  Scenario: Custom Headers
    Given the user initializes API client for "localhost" with "none" auth, "default" cert and "custom" headers
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200
    And the user validates response status is 403

  Scenario: Complex nested response validation
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response field "userId" exists
    And the user validates response body is an object
    And the user prints response body


