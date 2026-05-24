# API Testing with Generic Steps - Complete Guide

## 📋 Overview

The framework includes **50+ generic, parameterized API step definitions** supporting:
- ✅ All HTTP methods (GET, POST, PUT, PATCH, DELETE, custom)
- ✅ Authentication (Basic, Bearer, API Key, OAuth, JWT, Custom)
- ✅ SSL/TLS Certificates (Client Certs, CA, Mutual TLS, Pinning)
- ✅ Custom Headers (Pre-configured or custom per request)
- ✅ Path & Query Parameters
- ✅ Request/Response Validation
- ✅ Response Extraction & Reuse

---

## 🏗️ Configuration Files

### 1. **api.endpoints.js** - Define API endpoints
```javascript
const apiEndpoints = {
  jsonplaceholder: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
    getPosts: { endpoint: '/posts', method: 'GET' },
    createPost: { endpoint: '/posts', method: 'POST' },
    getPost: { endpoint: '/posts/{id}', method: 'GET' },
    updatePost: { endpoint: '/posts/{id}', method: 'PUT' },
    deletePost: { endpoint: '/posts/{id}', method: 'DELETE' }
  }
};
```

### 2. **api.auth.js** - Authentication configuration
```javascript
const auth = {
  none: { type: 'none' },
  basicAuth: { type: 'basic', username: 'user', password: 'pass' },
  bearerToken: { type: 'bearer', token: 'eyJhbGc...' },
  apiKey: { type: 'apiKey', keyName: 'X-API-Key', keyValue: 'sk_test_...' },
  oauth2: { type: 'oauth2', clientId: '...', clientSecret: '...' }
};
```

### 3. **api.headers.js** - Header sets
```javascript
const headers = {
  default: { 'Content-Type': 'application/json' },
  custom: { 'Content-Type': 'application/json', 'X-Custom': 'value' },
  withApiKey: { 'X-API-Key': 'sk_test_123' }
};
```

### 4. **api.certificates.js** - SSL/TLS certificates
```javascript
const certificates = {
  default: { rejectUnauthorized: true },
  clientCert: { 
    cert: fs.readFileSync('client-cert.pem'),
    key: fs.readFileSync('client-key.pem')
  },
  customCA: { ca: fs.readFileSync('ca-cert.pem') }
};
```

---

## 🎯 Complete API Testing Steps

### GIVEN Steps - Initialization

#### Basic Setup
```gherkin
Given the user initializes API client for "jsonplaceholder"
Given the user initializes API client for "localhost" with "basicAuth" authentication
Given the user initializes API client for "localhost" with "bearerToken" auth and "clientCert" certificate
Given the user initializes API client for "localhost" with "apiKey" auth, "customCA" cert and "custom" headers
```

#### Additional Setup
```gherkin
Given the user sets authorization token "eyJhbGc..."
Given the user sets request header "X-Custom-Header" to "value"
Given the user stores value "test-value" as "myKey"
```

---

### WHEN Steps - HTTP Requests

#### GET Requests
```gherkin
When the user makes a GET request to "getPosts"

When the user makes a GET request to "getPosts" with query params:
  | _start | 0  |
  | _limit | 5  |

When the user makes a GET request to "getPost" with path params:
  | id | 1 |

When the user makes a GET request to "searchProducts" with query params:
  | keyword  | laptop    |
  | category | electronics |
  | limit    | 20        |
```

#### POST Requests
```gherkin
When the user makes a POST request to "createPost" with JSON:
  """
  {
    "title": "My Post",
    "body": "Post content",
    "userId": 1
  }
  """

When the user makes a POST request to "createPost" with body:
  | body | {"title": "Post", "userId": 1} |

When the user makes a POST request to "login"
```

#### PUT Requests
```gherkin
When the user makes a PUT request to "updatePost" with body:
  | body | {"title": "Updated"} |

When the user makes a PUT request to "updatePost" with path params and body:
  | id   | 1                      |
  | body | {"title": "New Title"} |

When the user makes a PUT request to "updateProfile" with JSON:
  """
  {
    "name": "John Doe",
    "email": "john@example.com"
  }
  """
```

#### PATCH Requests
```gherkin
When the user makes a PATCH request to "updatePost" with body:
  | body | {"title": "Patched"} |

When the user makes a PATCH request to "updateField" with JSON:
  """
  {
    "field": "status",
    "value": "active"
  }
  """
```

#### DELETE Requests
```gherkin
When the user makes a DELETE request to "deletePost"

When the user makes a DELETE request to "deletePost" with path params:
  | id | 1 |

When the user makes a DELETE request to "deleteUser" with path params:
  | userId | 123 |
```

#### Custom Requests
```gherkin
When the user makes a "OPTIONS" request to "getPosts"
When the user makes a "HEAD" request to "getPost"
When the user makes a "TRACE" request to "endpoint"
When the user makes a "CONNECT" request to "endpoint"
```

---

### THEN Steps - Response Validation

#### Status Code Validation
```gherkin
Then the user validates response status is 200
Then the user validates response status is not 404
Then the user validates response status is between 200 and 299
```

#### Body Structure Validation
```gherkin
Then the user validates response body is an array
Then the user validates response body is an object
Then the user validates response body contains "id"
Then the user validates response body contains keys:
  | id     |
  | title  |
  | userId |
```

#### Array Validation
```gherkin
Then the user validates response body array length is 10
Then the user validates response body array length is greater than 5
Then the user validates response body array length is less than 20
```

#### Field Validation
```gherkin
Then the user validates response field "id" equals "1"
Then the user validates response field "status" equals "active"
Then the user validates response field "title" contains "Test"
Then the user validates response field "email" exists
Then the user validates response field "deletedAt" does not exist
Then the user validates response field "userId" is not null
Then the user validates response field "tags" is an array
Then the user validates response field "name" matches regex "^[A-Z][a-z]+$"
```

#### Header Validation
```gherkin
Then the user validates response header "content-type" exists
Then the user validates response header "x-ratelimit-limit" equals "100"
Then the user validates response header "authorization" exists
```

#### JSON Validation
```gherkin
Then the user validates response is valid JSON
```

#### Response Extraction
```gherkin
Then the user extracts "id" from response and stores as "postId"
Then the user extracts "token" from response and stores as "authToken"
Then the user extracts "user.email" from response and stores as "userEmail"
```

#### Debug
```gherkin
Then the user prints response body
Then the user prints last request details
```

---

## 🔥 Real-World Scenarios

### Scenario 1: Login and Use Token
```gherkin
Feature: Authentication Flow

  Scenario: Login and fetch profile
    Given the user initializes API client for "localhost"
    
    # Login to get token
    When the user makes a POST request to "login" with JSON:
      """
      {
        "email": "user@example.com",
        "password": "password123"
      }
      """
    Then the user validates response status is 200
    And the user extracts "token" from response and stores as "authToken"
    
    # Use token for next request
    When the user sets authorization token "stored_authToken"
    And the user makes a GET request to "getProfile"
    Then the user validates response status is 200
    And the user validates response body contains "email"
    And the user validates response field "email" equals "user@example.com"
```

### Scenario 2: Create, Read, Update, Delete (CRUD)
```gherkin
Feature: Complete CRUD Operations

  Scenario: CRUD workflow
    Given the user initializes API client for "jsonplaceholder"
    
    # CREATE
    When the user makes a POST request to "createPost" with JSON:
      """
      {
        "title": "New Post",
        "body": "Post body",
        "userId": 1
      }
      """
    Then the user validates response status is 201
    And the user extracts "id" from response and stores as "postId"
    
    # READ
    When the user makes a GET request to "getPost" with path params:
      | id | stored_postId |
    Then the user validates response status is 200
    And the user validates response field "title" equals "New Post"
    
    # UPDATE
    When the user makes a PUT request to "updatePost" with path params and body:
      | id   | stored_postId              |
      | body | {"title": "Updated Post"} |
    Then the user validates response status is 200
    And the user validates response field "title" equals "Updated Post"
    
    # DELETE
    When the user makes a DELETE request to "deletePost" with path params:
      | id | stored_postId |
    Then the user validates response status is 200
```

### Scenario 3: Authentication Types
```gherkin
Feature: Different Authentication Methods

  Scenario: Basic Authentication
    Given the user initializes API client for "localhost" with "basicAuth" authentication
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200

  Scenario: Bearer Token
    Given the user initializes API client for "localhost" with "bearerToken" authentication
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200

  Scenario: API Key
    Given the user initializes API client for "localhost" with "apiKey" authentication
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200

  Scenario: Mutual TLS (Client Certificate)
    Given the user initializes API client for "localhost" with "none" auth and "clientCert" certificate
    When the user makes a GET request to "getUsers"
    Then the user validates response status is 200
```

### Scenario 4: Complex Validation
```gherkin
Feature: Advanced Response Validation

  Scenario: Validate complex response structure
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 1 |
    Then the user validates response status is 200
    And the user validates response body is an object
    And the user validates response body contains keys:
      | userId |
      | id     |
      | title  |
      | body   |
    And the user validates response field "id" equals "1"
    And the user validates response field "userId" is not null
    And the user validates response field "title" contains "qui"
    And the user validates response field "title" matches regex "^[a-z\\s]+$"
```

### Scenario 5: Query Parameters & Filtering
```gherkin
Feature: Filtering and Pagination

  Scenario: Get filtered data with pagination
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPosts" with query params:
      | _start  | 0   |
      | _limit  | 10  |
      | _sort   | id  |
      | _order  | asc |
    Then the user validates response status is 200
    And the user validates response body is an array
    And the user validates response body array length is 10
```

### Scenario 6: Error Handling
```gherkin
Feature: Error Handling and Validation

  Scenario: Handle error responses
    Given the user initializes API client for "jsonplaceholder"
    When the user makes a GET request to "getPost" with path params:
      | id | 99999 |
    Then the user validates response status is not 200
    Or the user validates response status is 404

  Scenario: Validate error message
    Given the user initializes API client for "localhost"
    When the user makes a POST request to "login" with JSON:
      """
      {
        "email": "invalid@example.com",
        "password": "wrongpassword"
      }
      """
    Then the user validates response status is 401
    And the user validates response body contains "error"
    And the user validates response field "error" contains "Invalid credentials"
```

---

## 📊 Authentication Types Supported

| Auth Type | Config | Headers | Body |
|-----------|--------|---------|------|
| **None** | `none` | - | - |
| **Basic** | `basicAuth` | `Authorization: Basic base64(user:pass)` | - |
| **Bearer Token** | `bearerToken` | `Authorization: Bearer token` | - |
| **API Key (Header)** | `apiKey` | `X-API-Key: key_value` | - |
| **API Key (Query)** | `apiKeyQuery` | - | `?api_key=value` |
| **OAuth 2.0** | `oauth2` | `Authorization: Bearer token` | - |
| **Digest** | `digestAuth` | Digest auth header | - |
| **Custom** | `customToken` | Custom header | - |
| **AWS SigV4** | `awsSignatureV4` | AWS auth header | - |
| **HMAC** | `hmac` | HMAC signature | - |

---

## 🔒 Certificate Types Supported

| Type | Use Case | Config |
|------|----------|--------|
| **Default** | Standard HTTPS | `default` |
| **Client Cert** | Mutual TLS | `clientCert` |
| **Custom CA** | Self-signed cert | `customCA` |
| **Multiple CA** | Multiple authorities | `multipleCA` |
| **Pinning** | Certificate pinning | `certificatePinning` |
| **Self-Signed** | Dev/test | `selfSigned` |
| **Development** | Local testing | `development` |

---

## 📚 API Client Methods (Advanced)

```javascript
// In step definitions or hooks
apiClient.initializeClient(apiName, authType, certType, headerSet)
apiClient.get(endpoint, params, pathParams)
apiClient.post(endpoint, data, pathParams)
apiClient.put(endpoint, data, pathParams)
apiClient.patch(endpoint, data, pathParams)
apiClient.delete(endpoint, pathParams)
apiClient.customRequest(method, endpoint, data, params, pathParams, headers)

apiClient.getResponseStatus()
apiClient.getResponseBody()
apiClient.getResponseHeaders()
apiClient.extractFromResponse(path)
apiClient.storeValue(key, value)
apiClient.getStoredValue(key)
apiClient.setAuthToken(token)
apiClient.getAuthToken()
apiClient.validateResponse(expectedKeys)
```

---

## 🚀 Running API Tests

```bash
# Run all tests
npm test

# Run only API tests
npx cucumber-js features/api-testing.feature

# Run with specific tags
npx cucumber-js --tags "@api"

# Debug mode
PWDEBUG=1 npm test
```

---

## 📝 Best Practices

✅ **DO:**
- Store tokens from login for reuse
- Validate both status code and response body
- Use meaningful endpoint names in config
- Extract and reuse dynamic IDs (postId, userId, etc.)
- Validate arrays with length checks
- Use path params for resource IDs

❌ **DON'T:**
- Hardcode URLs in steps
- Skip status validation
- Assume response structure
- Ignore authentication setup
- Use invalid certificates in production

---

## 🔧 Extending API Testing

### Add New Endpoint
```javascript
// features/config/api.endpoints.js
const apiEndpoints = {
  myApi: {
    baseUrl: 'https://api.myapp.com',
    searchUsers: { endpoint: '/users/search', method: 'GET' }
  }
};
```

### Add New Authentication
```javascript
// features/config/api.auth.js
const auth = {
  myCustomAuth: {
    type: 'custom',
    headerName: 'X-Custom-Auth',
    headerValue: 'custom-token-value'
  }
};
```

### Add Custom Step
```javascript
// features/step_definitions/api.steps.js
When('custom step definition', async function () {
  await apiClient.customRequest(...);
});
```

---

## 📊 Example Output

```
✓ GET /posts (123ms)
  Status: 200
  Body: Array[100]
  Headers: { content-type: application/json }

✓ POST /posts (456ms)
  Status: 201
  Body: { id: 101, title: "Test", userId: 1 }
  Stored: id → 101

✓ PUT /posts/101 (234ms)
  Status: 200
  Body: { id: 101, title: "Updated" }

✓ DELETE /posts/101 (78ms)
  Status: 200
```

---

## 💡 Tips

- Use `.env` file to store sensitive credentials (API keys, passwords)
- Create separate API configurations for dev, staging, production
- Store auth tokens from login endpoint for subsequent requests
- Always validate response status AND body structure
- Use query params for filtering, path params for resource IDs
- Test both success (2xx) and error (4xx, 5xx) scenarios
