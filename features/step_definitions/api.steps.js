// features/step_definitions/api.steps.js
/**
 * Generic API Step Definitions
 * Supports: All HTTP methods, Authentication, Headers, Path/Query params, Certificates
 */

const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const APIClient = require('../support/api.client');

// Initialize API client
let apiClient;

/**
 * GIVEN Steps - Setup
 */

Given('the user initializes API client for {string}', async function (apiName) {
  apiClient = new APIClient();
  await apiClient.initializeClient(apiName, 'none', 'default', 'default');
  this.apiClient = apiClient;
});

Given('the user initializes API client for {string} with {string} authentication',
  async function (apiName, authType) {
    apiClient = new APIClient();
    await apiClient.initializeClient(apiName, authType, 'default', 'default');
    this.apiClient = apiClient;
  }
);

Given('the user initializes API client for {string} with {string} auth and {string} certificate',
  async function (apiName, authType, certType) {
    apiClient = new APIClient();
    await apiClient.initializeClient(apiName, authType, certType, 'default');
    this.apiClient = apiClient;
  }
);

Given('the user initializes API client for {string} with {string} auth, {string} cert and {string} headers',
  async function (apiName, authType, certType, headerSet) {
    apiClient = new APIClient();
    await apiClient.initializeClient(apiName, authType, certType, headerSet);
    this.apiClient = apiClient;
  }
);

Given('the user sets authorization token {string}', async function (token) {
  apiClient.setAuthToken(token);
});

Given('the user sets request header {string} to {string}', async function (headerName, headerValue) {
  if (apiClient.client) {
    apiClient.client.defaults.headers[headerName] = headerValue;
  }
});

Given('the user stores value {string} as {string}', async function (value, key) {
  apiClient.storeValue(key, value);
});

/**
 * WHEN Steps - Requests
 */

When('the user makes a GET request to {string}', async function (endpoint) {
  const response = await apiClient.get(endpoint);
  this.lastResponse = response;
});

When('the user makes a GET request to {string} with query params:', async function (endpoint, dataTable) {
  const params = dataTable.rowsHash();
  const response = await apiClient.get(endpoint, params);
  this.lastResponse = response;
});

When('the user makes a GET request to {string} with path params:', async function (endpoint, dataTable) {
  const pathParams = dataTable.rowsHash();
  const response = await apiClient.get(endpoint, null, pathParams);
  this.lastResponse = response;
});

When('the user makes a POST request to {string} with body:', async function (endpoint, dataTable) {
  const body = JSON.parse(dataTable.raw()[0][0]);
  const response = await apiClient.post(endpoint, body);
  this.lastResponse = response;
});

When('the user makes a POST request to {string} with JSON:', async function (endpoint, jsonString) {
  const body = JSON.parse(jsonString);
  const response = await apiClient.post(endpoint, body);
  this.lastResponse = response;
});

When('the user makes a POST request to {string}', async function (endpoint) {
  const response = await apiClient.post(endpoint);
  this.lastResponse = response;
});

When('the user makes a PUT request to {string} with body:', async function (endpoint, dataTable) {
  const body = JSON.parse(dataTable.raw()[0][0]);
  const response = await apiClient.put(endpoint, body);
  this.lastResponse = response;
});

When('the user makes a PUT request to {string} with path params and body:',
  async function (endpoint, dataTable) {
    const rows = dataTable.hashes();
    const pathParams = rows[0];
    const body = JSON.parse(rows[1].body);
    const response = await apiClient.put(endpoint, body, pathParams);
    this.lastResponse = response;
  }
);

When('the user makes a PATCH request to {string} with body:', async function (endpoint, dataTable) {
  const body = JSON.parse(dataTable.raw()[0][0]);
  const response = await apiClient.patch(endpoint, body);
  this.lastResponse = response;
});

When('the user makes a DELETE request to {string}', async function (endpoint) {
  const response = await apiClient.delete(endpoint);
  this.lastResponse = response;
});

When('the user makes a DELETE request to {string} with path params:', async function (endpoint, dataTable) {
  const pathParams = dataTable.rowsHash();
  const response = await apiClient.delete(endpoint, pathParams);
  this.lastResponse = response;
});

When('the user makes a {string} request to {string}', async function (method, endpoint) {
  const response = await apiClient.customRequest(method, endpoint);
  this.lastResponse = response;
});

When('the user makes a {string} request to {string} with body:',
  async function (method, endpoint, dataTable) {
    const body = JSON.parse(dataTable.raw()[0][0]);
    const response = await apiClient.customRequest(method, endpoint, body);
    this.lastResponse = response;
  }
);

/**
 * THEN Steps - Validations
 */

Then('the user validates response status is {int}', async function (expectedStatus) {
  const status = apiClient.getResponseStatus();
  expect(status).toBe(expectedStatus);
});

Then('the user validates response status is not {int}', async function (unexpectedStatus) {
  const status = apiClient.getResponseStatus();
  expect(status).not.toBe(unexpectedStatus);
});

Then('the user validates response status is between {int} and {int}',
  async function (minStatus, maxStatus) {
    const status = apiClient.getResponseStatus();
    expect(status).toBeGreaterThanOrEqual(minStatus);
    expect(status).toBeLessThanOrEqual(maxStatus);
  }
);

Then('the user validates response body contains {string}', async function (key) {
  const body = apiClient.getResponseBody();
  expect(body).toHaveProperty(key);
});

Then('the user validates response body contains keys:', async function (dataTable) {
  const keys = dataTable.raw().flat();
  const body = apiClient.getResponseBody();
  keys.forEach(key => {
    expect(body).toHaveProperty(key);
  });
});

Then('the user validates response body is an array', async function () {
  const body = apiClient.getResponseBody();
  expect(Array.isArray(body)).toBeTruthy();
});

Then('the user validates response body is an object', async function () {
  const body = apiClient.getResponseBody();
  expect(typeof body).toBe('object');
  expect(!Array.isArray(body)).toBeTruthy();
});

Then('the user validates response body array length is {int}', async function (expectedLength) {
  const body = apiClient.getResponseBody();
  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBe(expectedLength);
});

Then('the user validates response body array length is greater than {int}',
  async function (minLength) {
    const body = apiClient.getResponseBody();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(minLength);
  }
);

Then('the user validates response field {string} equals {string}', async function (field, expectedValue) {
  const value = apiClient.extractFromResponse(field);
  // Try to parse as number if it looks like one
  const actualValue = isNaN(expectedValue) ? expectedValue : Number(expectedValue);
  expect(value).toBe(actualValue);
});

Then('the user validates response field {string} contains {string}', async function (field, expectedValue) {
  const value = apiClient.extractFromResponse(field);
  expect(String(value)).toContain(expectedValue);
});

Then('the user validates response field {string} exists', async function (field) {
  const value = apiClient.extractFromResponse(field);
  expect(value).toBeDefined();
});

Then('the user validates response field {string} does not exist', async function (field) {
  const value = apiClient.extractFromResponse(field);
  expect(value).toBeUndefined();
});

Then('the user validates response field {string} is not null', async function (field) {
  const value = apiClient.extractFromResponse(field);
  expect(value).not.toBeNull();
});

Then('the user validates response field {string} is an array', async function (field) {
  const value = apiClient.extractFromResponse(field);
  expect(Array.isArray(value)).toBeTruthy();
});

Then('the user validates response field {string} matches regex {string}',
  async function (field, pattern) {
    const value = apiClient.extractFromResponse(field);
    const regex = new RegExp(pattern);
    expect(regex.test(value)).toBeTruthy();
  }
);

Then('the user validates response contains all keys:', async function (dataTable) {
  const keys = dataTable.raw().flat();
  const isValid = apiClient.validateResponse(keys);
  expect(isValid).toBeTruthy();
});

Then('the user validates response header {string} exists', async function (headerName) {
  const headers = apiClient.getResponseHeaders();
  expect(headers).toHaveProperty(headerName.toLowerCase());
});

Then('the user validates response header {string} equals {string}',
  async function (headerName, expectedValue) {
    const headers = apiClient.getResponseHeaders();
    expect(headers[headerName.toLowerCase()]).toBe(expectedValue);
  }
);

Then('the user extracts {string} from response and stores as {string}',
  async function (field, key) {
    const value = apiClient.extractFromResponse(field);
    apiClient.storeValue(key, value);
  }
);

Then('the user validates response is valid JSON', async function () {
  const body = apiClient.getResponseBody();
  try {
    JSON.stringify(body);
    expect(true).toBeTruthy();
  } catch {
    expect(false).toBeTruthy();
  }
});

Then('the user prints response body', async function () {
  console.log('\n========== API Response ==========');
  console.log(apiClient.prettifyResponse());
  console.log('================================\n');
});

Then('the user prints last request details', async function () {
  console.log('\n========== Last Request ==========');
  console.log(JSON.stringify(apiClient.getLastRequest(), null, 2));
  console.log('================================\n');
});

