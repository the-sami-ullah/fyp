// import axios from 'axios';
// import toast from 'react-hot-toast';

// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

// export const axiosClient = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 30000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor - Add token to every request
// axiosClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor - Handle errors globally
// axiosClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const message = error.response?.data?.message || 'Something went wrong';
    
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('role');
//       localStorage.removeItem('user');
//       toast.error('Session expired. Please login again.');
//       window.location.href = '/login';
//     } else if (error.response?.status === 403) {
//       toast.error('You do not have permission to perform this action');
//     } else if (error.response?.status === 500) {
//       toast.error('Server error. Please try again later');
//     } else {
//       toast.error(message);
//     }
    
//     return Promise.reject(error);
//   }
// );

// export default axiosClient;


import axios from 'axios';
import toast from 'react-hot-toast';

// Use environment variable or fallback to localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

console.log('API Base URL:', API_BASE_URL); // Debug log

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // Increased timeout for image upload
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add token to every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`Making request to: ${config.baseURL}${config.url}`); // Debug log
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error); // Debug log
    
    // Check if the request was to the login endpoint
    const isLoginRequest = error.config?.url?.includes('/login');
    
    if (error.code === 'ERR_NETWORK') {
      toast.error('Cannot connect to server. Please check if backend is running.');
      console.error('Network Error: Backend server might not be running');
    } else if (error.response?.status === 401) {
      if (isLoginRequest) {
        // If it's a login request, don't clear storage or redirect, just show the specific error
        const message = error.response?.data?.error || error.response?.data?.message || 'Invalid credentials';
        toast.error(message);
      } else {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
        toast.error('Session expired. Please login again.');
        window.location.href = '/login';
      }
    } else if (error.response?.status === 403) {
      toast.error('You do not have permission to perform this action');
    } else if (error.response?.status === 500) {
      toast.error('Server error. Please try again later');
    } else {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || 'Something went wrong';
      if (!isLoginRequest || error.response?.status !== 401) {
          toast.error(message);
      }
    }
    
    return Promise.reject(error);
  }
);

export default axiosClient;