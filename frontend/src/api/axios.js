/**
 * Axios Instance
 * Configured with base URL and JWT Authorization interceptor.
 * All API calls should use this instance instead of raw axios.
 */

import axios from 'axios';

// Base URL — uses env variable or falls back to local backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10-second timeout
});

/**
 * Request Interceptor
 * Automatically attaches JWT token to every outgoing request if available.
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sd_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * Handles global 401 errors — clears token and redirects to login.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear stale token and redirect to admin login
      localStorage.removeItem('sd_admin_token');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
