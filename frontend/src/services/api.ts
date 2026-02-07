import axios from 'axios';

// ============================================
// CREATE AXIOS INSTANCE
// ============================================
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,  // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================
// REQUEST INTERCEPTOR (runs before every request)
// ============================================
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here later
    // config.headers.Authorization = `Bearer ${token}`;
    
    console.log(`🌐 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR (runs after every response)
// ============================================
api.interceptors.response.use(
  (response) => {
    console.log(`✅ Response from ${response.config.url}`);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error(`❌ ${error.response.status}: ${error.response.data.error}`);
    } else if (error.request) {
      // No response received
      console.error('❌ No response from server');
    } else {
      // Request setup error
      console.error('❌ Request error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;