// src/api/axios.ts
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: false,
});

/**
 * =========================
 * REQUEST INTERCEPTOR
 * - Chỉ gắn token nếu có
 * - KHÔNG redirect
 * - KHÔNG reject
 * =========================
 */
api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
  
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
  
      return config;
    },
    (error) => Promise.reject(error)
  );
  
  /**
   * =========================
   * RESPONSE INTERCEPTOR
   * - Nếu token hết hạn / sai
   * - Logout + redirect về login
   * =========================
   */
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response?.status;
  
      if (status === 401 || status === 403) {
        localStorage.removeItem('token');
  
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
      }
  
      return Promise.reject(error);
    }
  );
  
export default api;
