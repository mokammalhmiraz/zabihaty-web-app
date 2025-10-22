'use client';

import { createContext, useState, useEffect, useRef } from 'react';
import axiosInstance from '../utils/axiosInstance';
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Load user data from localStorage on initialization
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      localStorage.removeItem('user'); // Clear any stale data
    }
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(true); // Loading state
  const hasFetched = useRef(false);
  // Fetch user information on initial load
  useEffect(() => {
    const fetchUser = async () => {
      
      try {
      const res = await axiosInstance.get('http://localhost:3000/api/auth/me'); // Fetch logged-in user
      setUser(res.data.user); // Set user data
        // localStorage.setItem("user", JSON.stringify(res.data.user));
      } catch (error) {
      console.error('Failed to fetch user:', error);
      setUser(null); // Reset user if no session exists
      } finally {
      setLoading(false); // Stop loading state
      }
    };

    if (!hasFetched.current) {
      // Only fetch if not already fetched
      hasFetched.current = true;
      fetchUser();
    }
    
  }, []);

  // Sync user state with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]); // Runs whenever `user` changes


  // Login function
  const login = async (email, phone, password) => {
    try {
      const res = await axiosInstance.post('http://localhost:3000/api/auth/login', { email, phone, password });
      setUser(res.data.user); // Set user data from login response
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Invalid login credentials');
    }
  };

  // Register function
  const register = async (email, phone, username, password) => {
    try {
      console.log('Registering:', email, phone, username, password);
      const res = await axiosInstance.post('http://localhost:3000/api/auth/register', { email, phone, username, password });
      setUser(res.data.user); // Set user data from register response
      verifyEmail(email); // Send verification email
    } catch (error) {
      console.error('Registration failed:', error);
      throw new Error('Registration failed');
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await axiosInstance.post('http://localhost:3000/api/auth/logout'); // Call backend to clear cookies
      localStorage.removeItem('user'); // Clear user data from localStorage
      setUser(null);
      hasFetched.current = false;
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Verify Email
  const verifyEmail = async (email) => {
    console.log('Verifying email:', email);
    try {
      const res = await axiosInstance.post('http://localhost:3000/api/auth/verify-email', { email });
      console.log('Verification email sent:', res.data.message);
    } catch (error) {
      console.error('Failed to send verification email:', error);
    }
  };

  // Verify Phone
  const verifyPhone = async (phone) => {
    try {
      const res = await axiosInstance.post('/api/auth/verify-phone', { phone });
      console.log('Verification SMS sent:', res.data.message);
    } catch (error) {
      console.error('Failed to send verification SMS:', error);
    }
  };

  // Resend Verification Code
  const resendVerificationCode = async (email, phone) => {
    try {
      const res = await axiosInstance.post('/api/auth/resend-verification-code', { email, phone });
      console.log('Verification code resent:', res.data.message);
    } catch (error) {
      console.error('Failed to resend verification code:', error);
    }
  };

  // Change Password
  const changePassword = async (oldPassword, newPassword) => {
    try {
      const res = await axiosInstance.post('/api/auth/change-password', { oldPassword, newPassword });
      console.log('Password changed successfully:', res.data.message);
    } catch (error) {
      console.error('Failed to change password:', error);
    }
  };

  // Delete Account
  const deleteAccount = async () => {
    try {
      const res = await axiosInstance.delete('/api/auth/delete-account');
      console.log('Account deleted successfully:', res.data.message);
      setUser(null); // Log out after account deletion
    } catch (error) {
      console.error('Failed to delete account:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      user, 
      loading, 
      login, 
      register, 
      logout, 
      verifyEmail, 
      verifyPhone, 
      resendVerificationCode, 
      changePassword, 
      deleteAccount
    }}>
      {children}
    </AuthContext.Provider>
  );
};
