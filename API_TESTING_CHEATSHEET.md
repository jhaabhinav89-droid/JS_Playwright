# API Testing Quick Reference

## 🚀 Initialize Client

```gherkin
Given the user initializes API client for "jsonplaceholder"
Given the user initializes API client for "localhost" with "basicAuth" authentication
Given the user initializes API client for "localhost" with "bearerToken" auth and "clientCert" certificate
Given the user initializes API client for "localhost" with "apiKey" auth, "customCA" cert and "custom" headers
```

## 📝 Setup

```gherkin
Given the user sets authorization token "eyJhbGc..."
Given the user sets request header "X-Custom" to "value"
Given the user stores value "123" as "userId"
```

---

## 🔍 GET Requests

```gherkin
When the user makes a GET request to "getPosts"

When the user makes a GET request to "getPosts" with query params:
  | _start | 0   |
  | _limit | 10  |

When the user makes a GET request to "getPost" with path params:
  | id | 1 |

When the user makes a GET request to "searchUsers" with query params:
  | keyword | john  |
  | status  | active |
```

---

## ✍️ POST Requests

```gherkin
When the user makes a POST request to "createPost" with JSON:
  """
  {
    "title": "My Post",
    "body": "Content",
    "userId": 1
  }
  """

When the user makes a POST request to "createUser" with body:
  | body | {"name": "John", "email": "john@example.com"} |
```

---

## 📤 PUT/PATCH Requests

```gherkin
When the user makes a PUT request to "updatePost" with body:
  | body | {"title": "Updated"} |

When the user makes a PUT request to "updatePost" with path params and body:
  | id   | 1                  |
  | body | {"title": "Title"} |

When the user makes a PATCH request to "updatePost" with JSON:
  """
  {
    "status": "active"
  }
  """
```

---

## 🗑️ DELETE Requests

```gherkin
When the user makes a DELETE request to "deletePost"

When the user makes a DELETE request to "deletePost" with path params:
  | id | 1 |
```

---

## ✅ Status Code Validation

```gherkin
Then the user validates response status is 200
Then the user validates response status is not 404
Then the user validates response status is between 200 and 299
```

---

## 📦 Body Validation

```gherkin
Then the user validates response body is an array
Then the user validates response body is an object
Then the user validates response body contains "id"
Then the user validates response body array length is 10
Then the user validates response body array length is greater than 5
```

---

## 🔎 Field Validation

```gherkin
Then the user validates response field "id" equals "1"
Then the user validates response field "title" contains "Test"
Then the user validates response field "email" exists
Then the user validates response field "deletedAt" does not exist
Then the user validates response field "userId" is not null
Then the user validates response field "tags" is an array
Then the user validates response field "name" matches regex "^[A-Za-z]+$"
```

---

## 📋 Multiple Field Validation

```gherkin
Then the user validates response body contains keys:
  | id     |
  | title  |
  | userId |
```

---

## 📡 Header Validation

```gherkin
Then the user validates response header "content-type" exists
Then the user validates response header "x-ratelimit-limit" equals "100"
```

---

## 💾 Extract & Store

```gherkin
Then the user extracts "id" from response and stores as "postId"
Then the user extracts "token" from response and stores as "authToken"
Then the user extracts "user.profile.email" from response and stores as "userEmail"
```

---

## 🔐 Authentication Types

```gherkin
Given the user initializes API client for "api" with "none" authentication
Given the user initializes API client for "api" with "basicAuth" authentication
Given the user initializes API client for "api" with "bearerToken" authentication
Given the user initializes API client for "api" with "apiKey" authentication
Given the user initializes API client for "api" with "oauth2" authentication
Given the user initializes API client for "api" with "hmac" authentication
```

---

## 🔒 Certificate Types

```gherkin
Given the user initializes API client for "api" with "basicAuth" auth and "default" certificate
Given the user initializes API client for "api" with "basicAuth" auth and "clientCert" certificate
Given the user initializes API client for "api" with "basicAuth" auth and "customCA" certificate
Given the user initializes API client for "api" with "basicAuth" auth and "certificatePinning" certificate
```

---

## 📊 Header Sets

```gherkin
Given the user initializes API client for "api" with "none" auth, "default" cert and "default" headers
Given the user initializes API client for "api" with "none" auth, "default" cert and "custom" headers
Given the user initializes API client for "api" with "none" auth, "default" cert and "withApiKey" headers
Given the user initializes API client for "api" with "none" auth, "default" cert and "oauth" headers
```

---

## 🔥 Complete Example

```gherkin
Feature: User Management API

  Scenario: Complete CRUD workflow
    # Setup
    Given the user initializes API client for "localhost" with "bearerToken" authentication
    
    # Create
    When the user makes a POST request to "createUser" with JSON:
      """
      {
        "name": "John Doe",
        "email": "john@example.com",
        "role": "admin"
      }
      """
    Then the user validates response status is 201
    And the user extracts "id" from response and stores as "userId"
    
    # Read
    When the user makes a GET request to "getUser" with path params:
      | id | stored_userId |
    Then the user validates response status is 200
    And the user validates response field "email" equals "john@example.com"
    
    # Update
    When the user makes a PUT request to "updateUser" with path params and body:
      | id   | stored_userId            |
      | body | {"role": "super_admin"} |
    Then the user validates response status is 200
    
    # Delete
    When the user makes a DELETE request to "deleteUser" with path params:
      | id | stored_userId |
    Then the user validates response status is 204
    Or the user validates response status is 200
```

---

## 🎯 Real-World Patterns

### Login & Access Protected Endpoint
```gherkin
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

When the user sets authorization token "stored_authToken"
And the user makes a GET request to "getProfile"
Then the user validates response status is 200
```

### Pagination
```gherkin
When the user makes a GET request to "getUsers" with query params:
  | page     | 1  |
  | pageSize | 10 |
Then the user validates response body is an array
And the user validates response body array length is 10
```

### Search & Filter
```gherkin
When the user makes a GET request to "searchProducts" with query params:
  | keyword   | laptop       |
  | category  | electronics |
  | minPrice  | 500         |
  | maxPrice  | 2000        |
Then the user validates response body array length is greater than 0
```

### Error Handling
```gherkin
When the user makes a GET request to "getUser" with path params:
  | id | 99999 |
Then the user validates response status is 404
And the user validates response body contains "error"
And the user validates response field "message" contains "not found"
```

---

## 🛠️ Common HTTP Methods

| Method | Use | Example |
|--------|-----|---------|
| GET | Retrieve data | `When the user makes a GET request to "getPosts"` |
| POST | Create new data | `When the user makes a POST request to "createPost"` |
| PUT | Replace entire resource | `When the user makes a PUT request to "updatePost"` |
| PATCH | Partial update | `When the user makes a PATCH request to "updateField"` |
| DELETE | Remove data | `When the user makes a DELETE request to "deletePost"` |

---

## 🔌 API Configuration Example

```javascript
// features/config/api.endpoints.js
const apiEndpoints = {
  localhost: {
    baseUrl: 'http://localhost:3000/api',
    login: { endpoint: '/auth/login', method: 'POST' },
    getUsers: { endpoint: '/users', method: 'GET' },
    getUser: { endpoint: '/users/{id}', method: 'GET' },
    createUser: { endpoint: '/users', method: 'POST' },
    updateUser: { endpoint: '/users/{id}', method: 'PUT' },
    deleteUser: { endpoint: '/users/{id}', method: 'DELETE' }
  }
};
```

---

## 🚀 Run Tests

```bash
# All tests
npm test

# Only API tests
npx cucumber-js features/api-testing.feature

# Specific scenario
npx cucumber-js features/api-testing.feature --name "Complete CRUD"

# Debug
PWDEBUG=1 npm test
```

---

## 💡 Tips

✅ Always validate status code
✅ Extract and reuse IDs from responses
✅ Validate array length for list endpoints
✅ Use path params for resource IDs
✅ Use query params for filtering
✅ Store tokens for authenticated requests
✅ Test both success and error cases
