// features/config/api.endpoints.js
/**
 * API Endpoints Configuration
 * Format: { apiName: { endpoint: url, method: GET|POST|PUT|DELETE|PATCH } }
 */

const apiEndpoints = {
  // Public APIs
  jsonplaceholder: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
    getPosts: {
      endpoint: '/posts',
      method: 'GET'
    },
    getPost: {
      endpoint: '/posts/{id}',
      method: 'GET'
    },
    createPost: {
      endpoint: '/posts',
      method: 'POST'
    },
    updatePost: {
      endpoint: '/posts/{id}',
      method: 'PUT'
    },
    deletePost: {
      endpoint: '/posts/{id}',
      method: 'DELETE'
    },
    getComments: {
      endpoint: '/comments',
      method: 'GET'
    },
    getUsers: {
      endpoint: '/users',
      method: 'GET'
    }
  },

  // Local/Staging API
  localhost: {
    baseUrl: 'http://localhost:3000/api',
    login: {
      endpoint: '/auth/login',
      method: 'POST'
    },
    register: {
      endpoint: '/auth/register',
      method: 'POST'
    },
    getProfile: {
      endpoint: '/user/profile',
      method: 'GET'
    },
    updateProfile: {
      endpoint: '/user/profile',
      method: 'PUT'
    },
    getUsers: {
      endpoint: '/users',
      method: 'GET'
    },
    getUserById: {
      endpoint: '/users/{id}',
      method: 'GET'
    },
    createUser: {
      endpoint: '/users',
      method: 'POST'
    },
    deleteUser: {
      endpoint: '/users/{id}',
      method: 'DELETE'
    },
    getProducts: {
      endpoint: '/products',
      method: 'GET'
    },
    searchProducts: {
      endpoint: '/products/search',
      method: 'GET'
    },
    createOrder: {
      endpoint: '/orders',
      method: 'POST'
    },
    getOrders: {
      endpoint: '/orders',
      method: 'GET'
    },
    getOrderById: {
      endpoint: '/orders/{id}',
      method: 'GET'
    }
  },

  // Production API
  production: {
    baseUrl: 'https://api.example.com',
    login: {
      endpoint: '/v1/auth/login',
      method: 'POST'
    },
    register: {
      endpoint: '/v1/auth/register',
      method: 'POST'
    },
    getProfile: {
      endpoint: '/v1/user/profile',
      method: 'GET'
    },
    updateProfile: {
      endpoint: '/v1/user/profile',
      method: 'PUT'
    },
    getUsers: {
      endpoint: '/v1/users',
      method: 'GET'
    },
    createUser: {
      endpoint: '/v1/users',
      method: 'POST'
    }
  },

  // Staging API
  staging: {
    baseUrl: 'https://staging-api.example.com',
    login: {
      endpoint: '/v1/auth/login',
      method: 'POST'
    },
    getProfile: {
      endpoint: '/v1/user/profile',
      method: 'GET'
    }
  }
};

module.exports = apiEndpoints;
