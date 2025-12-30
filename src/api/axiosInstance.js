// src/api/axiosInstance.js
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://10.13.223.73:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (optional, for token)
axiosInstance.interceptors.request.use(
  config => {
    // const token = localStorage.getItem('token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    // Forward structured error to component
    if (error.response) {
      // Server responded with a status code out of 2xx
      return Promise.reject({
        status: error.response.status,
        data: error.response.data,
      });
    } else if (error.request) {
      // Request was made but no response
      return Promise.reject({
        status: null,
        data: { message: "No response from server" },
      });
    } else {
      // Something else
      return Promise.reject({
        status: null,
        data: { message: error.message },
      });
    }
  }
);

export default axiosInstance;
