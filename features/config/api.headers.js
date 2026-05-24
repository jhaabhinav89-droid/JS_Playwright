// features/config/api.headers.js
/**
 * API Headers Configuration
 * Format: { headerSetName: { headerKey: headerValue } }
 */

const apiHeaders = {
  // Standard headers
  default: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },

  // JSON API headers
  jsonApi: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },

  // Form data headers (for multipart/form-data)
  formData: {
    'Accept': 'application/json'
    // Note: 'Content-Type': 'multipart/form-data' is set automatically by axios
  },

  // XML headers
  xml: {
    'Content-Type': 'application/xml',
    'Accept': 'application/xml'
  },

  // CSV headers
  csv: {
    'Content-Type': 'text/csv',
    'Accept': 'text/csv'
  },

  // Custom application headers
  custom: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Application-ID': 'test-app',
    'X-Client-Version': '1.0.0'
  },

  // Headers with API key
  withApiKey: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-API-Key': process.env.API_KEY || 'test-api-key-123'
  },

  // Headers with custom user agent
  withUserAgent: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'Playwright-API-Testing/1.0'
  },

  // Headers for OAuth
  oauth: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': 'Bearer ' + (process.env.OAUTH_TOKEN || '')
  },

  // Headers for basic auth will be added dynamically
  // Headers for JWT will be added dynamically
  // Headers with custom token
  customToken: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
    // Token added dynamically
  }
};

module.exports = apiHeaders;
