import axios from 'axios';
import Router from 'next/router';
import 'dotenv/config';

const isClient = typeof window !== 'undefined';

// Create Axios instance
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000', // Use the backend URL
  withCredentials: true, // Ensure cookies are sent with each request
});

// Add response interceptor to handle token refresh
axiosInstance.interceptors.response.use(
  (response) => response, // Return response if no error
  async (error) => {
    const originalRequest = error.config;

    // If the error is 401 (Unauthorized), try refreshing the token
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await axiosInstance.post('/api/auth/refresh'); // Call refresh API
        if (isClient) {
          Router.push('/login'); // Redirect to login page if refresh fails
        }
      } catch (refreshError) {
        Router.push('/login'); // Redirect to login page if refresh fails
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error); // Reject other errors as usual
  }
);

export default axiosInstance;
