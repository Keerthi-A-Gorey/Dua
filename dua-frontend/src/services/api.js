import axios from 'axios';

// Use environment variable or fallback to localhost
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const API = axios.create({
  baseURL: API_URL,
  timeout: 5000, // Timeout after 5s to trigger fallback quickly if server is down
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Helper to determine if we should fall back to mock data
export const isNetworkError = (error) => {
  return !error.response || error.code === 'ERR_NETWORK' || error.message === 'Network Error';
};

export default API;