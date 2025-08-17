import axios from 'axios';
import { apiConfig, API_ENDPOINTS, getApiUrl } from '../config/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const chatAPI = {
  analyzeWithAI: async (analysisData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.ATS.ANALYZE, analysisData);
      return response.data;
    }
    catch (error) {
      throw error;
    }
  }
}

// Auth API functions
export const authAPI = {
  signup: async (userData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.SIGNUP, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  login: async (credentials) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    // For JWT, logout is handled client-side by removing the token
    localStorage.removeItem('authToken');
    return Promise.resolve({ message: 'Logged out successfully' });
  },

  forgotPassword: async (email) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  resetPassword: async (token, newPassword) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        token,
        newPassword
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// ATS API functions
export const atsAPI = {
  score: async (resumeData, jobDescription) => {
    try {
      const formData = new FormData();
      formData.append('resume', resumeData);
      formData.append('jobDescription', jobDescription);
      
      const response = await apiClient.post(API_ENDPOINTS.ATS.SCORE, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  analyze: async (analysisData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.ATS.ANALYZE, analysisData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getHistory: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.ATS.HISTORY);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// User API functions
export const userAPI = {
  getProfile: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.USER.PROFILE);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  updateProfile: async (profileData) => {
    try {
      const response = await apiClient.put(API_ENDPOINTS.USER.UPDATE_PROFILE, profileData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  deleteAccount: async () => {
    try {
      const response = await apiClient.delete(API_ENDPOINTS.USER.DELETE_ACCOUNT);
      localStorage.removeItem('authToken');
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default apiClient;
