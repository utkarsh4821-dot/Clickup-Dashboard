import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// In-memory token holder (as specified: frontend stores access token in memory, not localStorage to reduce XSS risk)
let accessToken = null;

export const setAuthToken = (token) => {
  accessToken = token;
};

export const getAuthToken = () => accessToken;

const axiosClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      console.warn('Unauthorized request - redirecting or clearing token');
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
