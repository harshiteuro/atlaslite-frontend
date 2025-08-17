// API Configuration
const API_CONFIG = {
  // Development environment
  development: {
    baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 60000
  },
  // Production environment
  production: {
    baseURL: process.env.REACT_APP_API_BASE_URL || 'https://your-production-api.com',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 60000
  },
  // Staging environment
  staging: {
    baseURL: process.env.REACT_APP_API_BASE_URL || 'https://your-staging-api.com',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 60000
  }
};

// Get current environment
const environment = process.env.NODE_ENV || 'development';

// Export the configuration for current environment
export const apiConfig = API_CONFIG[environment];

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/auth/signup',
    LOGIN: '/auth/login',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  ATS: {
    SCORE: '/ats/score',
    ANALYZE: '/ats/analyse',
    HISTORY: '/ats/history'
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile/update',
    DELETE_ACCOUNT: '/user/delete'
  }
};

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
  return `${apiConfig.baseURL}${endpoint}`;
};

// Default export for easy import
export default {
  config: apiConfig,
  endpoints: API_ENDPOINTS,
  getUrl: getApiUrl
};
