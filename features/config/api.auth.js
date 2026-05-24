// features/config/api.auth.js
/**
 * API Authentication Configuration
 * Supports: Basic Auth, Bearer Token, API Key, OAuth, JWT, Certificates
 */

const auth = {
  // No authentication
  none: {
    type: 'none'
  },

  // Basic Authentication (username:password encoded in Base64)
  basicAuth: {
    type: 'basic',
    username: process.env.API_USERNAME || 'admin',
    password: process.env.API_PASSWORD || 'admin123'
  },

  // Bearer Token / JWT
  bearerToken: {
    type: 'bearer',
    token: process.env.BEARER_TOKEN || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'
  },

  // API Key in header
  apiKey: {
    type: 'apiKey',
    keyName: 'X-API-Key',
    keyValue: process.env.API_KEY || 'sk_test_123456789'
  },

  // API Key in query parameter
  apiKeyQuery: {
    type: 'apiKeyQuery',
    paramName: 'api_key',
    paramValue: process.env.API_KEY || 'sk_test_123456789'
  },

  // OAuth 2.0
  oauth2: {
    type: 'oauth2',
    clientId: process.env.OAUTH_CLIENT_ID || 'client-id',
    clientSecret: process.env.OAUTH_CLIENT_SECRET || 'client-secret',
    grantType: 'client_credentials',
    tokenEndpoint: 'https://auth.example.com/token'
  },

  // Digest Authentication
  digestAuth: {
    type: 'digest',
    username: process.env.DIGEST_USERNAME || 'user',
    password: process.env.DIGEST_PASSWORD || 'pass',
    realm: 'api@example.com',
    nonce: 'xyz'
  },

  // Custom token
  customToken: {
    type: 'custom',
    headerName: 'Authorization',
    headerValue: process.env.CUSTOM_TOKEN || 'CustomToken xyz123'
  },

  // AWS Signature V4 (for AWS API Gateway)
  awsSignatureV4: {
    type: 'awsSignatureV4',
    accessKey: process.env.AWS_ACCESS_KEY_ID,
    secretKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: 'us-east-1',
    service: 'execute-api'
  },

  // HMAC Signature
  hmac: {
    type: 'hmac',
    secret: process.env.HMAC_SECRET || 'shared-secret-key',
    algorithm: 'sha256'
  }
};

module.exports = auth;
