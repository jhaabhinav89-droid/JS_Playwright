// features/support/api.client.js
/**
 * API Client - Handles all API requests with auth, headers, certificates
 */

const axios = require('axios');
const fs = require('fs');
const path = require('path');

const apiEndpoints = require('../config/api.endpoints');
const apiHeaders = require('../config/api.headers');
const apiAuth = require('../config/api.auth');
const certificates = require('../config/api.certificates');

class APIClient {
  constructor() {
    this.client = null;
    this.lastResponse = null;
    this.lastRequest = null;
    this.authToken = null;
    this.baseURL = null;
    this.currentApi = null;
  }

  /**
   * Initialize API client with configuration
   */
  async initializeClient(apiName, authType = 'none', certType = 'default', headerSet = 'default') {
    try {
      const apiConfig = apiEndpoints[apiName];
      if (!apiConfig) {
        throw new Error(`API configuration not found for: ${apiName}`);
      }

      const auth = apiAuth[authType] || apiAuth.none;
      const cert = certificates[certType] || certificates.default;
      const headers = apiHeaders[headerSet] || apiHeaders.default;

      this.baseURL = apiConfig.baseUrl;
      this.currentApi = apiName;

      // Build axios config
      const config = {
        baseURL: this.baseURL,
        headers: { ...headers },
        httpsAgent: this.buildAgent(cert),
        httpAgent: this.buildAgent(cert),
        timeout: 30000,
        validateStatus: () => true // Don't throw on any status
      };

      // Apply authentication
      this.applyAuthentication(config, auth);

      this.client = axios.create(config);

      // Store current config for reference
      this.currentConfig = { apiName, authType, certType, headerSet };

      return true;
    } catch (error) {
      throw new Error(`Failed to initialize API client: ${error.message}`);
    }
  }

  /**
   * Build HTTPS/HTTP agent with certificate configuration
   */
  buildAgent(cert) {
    const https = require('https');

    if (cert.type === 'mutual-tls' && cert.cert && cert.key) {
      return new https.Agent({
        cert: cert.cert,
        key: cert.key,
        passphrase: cert.passphrase,
        rejectUnauthorized: cert.rejectUnauthorized
      });
    }

    if (cert.type === 'custom-ca' && cert.ca) {
      return new https.Agent({
        ca: cert.ca,
        rejectUnauthorized: cert.rejectUnauthorized
      });
    }

    if (cert.type === 'multiple-ca' && cert.ca && cert.ca.length > 0) {
      return new https.Agent({
        ca: cert.ca,
        rejectUnauthorized: cert.rejectUnauthorized
      });
    }

    if (cert.type === 'self-signed' && cert.ca) {
      return new https.Agent({
        ca: cert.ca,
        rejectUnauthorized: cert.rejectUnauthorized
      });
    }

    return new https.Agent({
      rejectUnauthorized: cert.rejectUnauthorized
    });
  }

  /**
   * Apply authentication to request config
   */
  applyAuthentication(config, auth) {
    switch (auth.type) {
      case 'basic':
        const credentials = Buffer.from(`${auth.username}:${auth.password}`).toString('base64');
        config.headers['Authorization'] = `Basic ${credentials}`;
        break;

      case 'bearer':
        config.headers['Authorization'] = `Bearer ${auth.token}`;
        break;

      case 'apiKey':
        config.headers[auth.keyName] = auth.keyValue;
        break;

      case 'apiKeyQuery':
        config.params = { ...config.params, [auth.paramName]: auth.paramValue };
        break;

      case 'custom':
        config.headers[auth.headerName] = auth.headerValue;
        break;

      case 'none':
      default:
        // No authentication
        break;
    }
  }

  /**
   * Get endpoint configuration
   */
  getEndpoint(endpointName) {
    const endpoint = apiEndpoints[this.currentApi]?.[endpointName];
    if (!endpoint) {
      throw new Error(`Endpoint not found: ${endpointName}`);
    }
    return endpoint;
  }

  /**
   * Replace path parameters in endpoint
   */
  replacePathParams(endpoint, params) {
    let url = endpoint;
    if (params && typeof params === 'object') {
      Object.keys(params).forEach(key => {
        url = url.replace(`{${key}}`, params[key]);
      });
    }
    return url;
  }

  /**
   * Make a GET request
   */
  async get(endpoint, params = null, pathParams = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const response = await this.client.get(url, { params });

      this.lastRequest = { method: 'GET', endpoint, params, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`GET request failed: ${error.message}`);
    }
  }

  /**
   * Make a POST request
   */
  async post(endpoint, data = null, pathParams = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const response = await this.client.post(url, data);

      this.lastRequest = { method: 'POST', endpoint, data, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`POST request failed: ${error.message}`);
    }
  }

  /**
   * Make a PUT request
   */
  async put(endpoint, data = null, pathParams = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const response = await this.client.put(url, data);

      this.lastRequest = { method: 'PUT', endpoint, data, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`PUT request failed: ${error.message}`);
    }
  }

  /**
   * Make a PATCH request
   */
  async patch(endpoint, data = null, pathParams = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const response = await this.client.patch(url, data);

      this.lastRequest = { method: 'PATCH', endpoint, data, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`PATCH request failed: ${error.message}`);
    }
  }

  /**
   * Make a DELETE request
   */
  async delete(endpoint, pathParams = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const response = await this.client.delete(url);

      this.lastRequest = { method: 'DELETE', endpoint, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`DELETE request failed: ${error.message}`);
    }
  }

  /**
   * Make a custom request with full control
   */
  async customRequest(method, endpoint, data = null, params = null, pathParams = null, headers = null) {
    try {
      const endpointConfig = this.getEndpoint(endpoint);
      let url = this.replacePathParams(endpointConfig.endpoint, pathParams);

      const config = {};
      if (params) config.params = params;
      if (headers) config.headers = headers;

      const response = await this.client.request({
        method,
        url,
        data,
        ...config
      });

      this.lastRequest = { method, endpoint, data, params, pathParams, url };
      this.lastResponse = response;

      return response;
    } catch (error) {
      this.lastResponse = { status: 0, data: null, error: error.message };
      throw new Error(`Custom request failed: ${error.message}`);
    }
  }

  /**
   * Get response status
   */
  getResponseStatus() {
    return this.lastResponse?.status;
  }

  /**
   * Get response body
   */
  getResponseBody() {
    return this.lastResponse?.data;
  }

  /**
   * Get response headers
   */
  getResponseHeaders() {
    return this.lastResponse?.headers;
  }

  /**
   * Get response time
   */
  getResponseTime() {
    return this.lastResponse?.headers?.['x-response-time'] || 'N/A';
  }

  /**
   * Extract value from response using JSONPath or dot notation
   */
  extractFromResponse(path) {
    const obj = this.lastResponse?.data;
    if (!obj || !path) return null;

    const keys = path.split('.');
    let value = obj;

    for (const key of keys) {
      if (value && typeof value === 'object') {
        value = value[key];
      } else {
        return null;
      }
    }

    return value;
  }

  /**
   * Store value for later use
   */
  storeValue(key, value) {
    if (!this.storedValues) this.storedValues = {};
    this.storedValues[key] = value;
  }

  /**
   * Get stored value
   */
  getStoredValue(key) {
    return this.storedValues?.[key];
  }

  /**
   * Set authorization token
   */
  setAuthToken(token) {
    this.authToken = token;
    if (this.client) {
      this.client.defaults.headers['Authorization'] = `Bearer ${token}`;
    }
  }

  /**
   * Get authorization token
   */
  getAuthToken() {
    return this.authToken;
  }

  /**
   * Get last response
   */
  getLastResponse() {
    return this.lastResponse;
  }

  /**
   * Get last request
   */
  getLastRequest() {
    return this.lastRequest;
  }

  /**
   * Validate response against schema (basic validation)
   */
  validateResponse(expectedKeys) {
    const data = this.lastResponse?.data;
    if (!data) return false;

    if (Array.isArray(expectedKeys)) {
      return expectedKeys.every(key => key in data);
    }

    return typeof expectedKeys === 'object'
      ? Object.keys(expectedKeys).every(key => key in data)
      : false;
  }

  /**
   * Pretty print response
   */
  prettifyResponse() {
    return JSON.stringify(this.lastResponse?.data, null, 2);
  }
}

module.exports = APIClient;
