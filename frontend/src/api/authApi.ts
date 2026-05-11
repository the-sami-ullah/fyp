// 


import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User
} from '../types/auth.types';
import {
  mockLogin,
  mockRegister,
  mockLogout,
  mockGetProfile,
  mockRefreshToken
} from '../services/mockAuthService';

// Set USE_MOCK_API to true for testing without backend
const USE_MOCK_API = false;

// Real API imports (for when backend is ready)
import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export const authApi = {
  // Login user
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    if (USE_MOCK_API) {
      const response = await mockLogin(credentials.email, credentials.password, credentials.role);
      return response as LoginResponse;
    }
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },

  // Register new user
  register: async (userData: RegisterRequest): Promise<RegisterResponse> => {
    if (USE_MOCK_API) {
      const response = await mockRegister(userData);
      return response as RegisterResponse;
    }
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<void> => {
    if (USE_MOCK_API) {
      await mockLogout();
      return;
    }
    await axiosClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  // Refresh token
  refreshToken: async (refreshToken: string): Promise<{ token: string }> => {
    if (USE_MOCK_API) {
      const response = await mockRefreshToken(refreshToken);
      return response;
    }
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, { refreshToken });
    return response.data;
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const token = localStorage.getItem('token');
    if (USE_MOCK_API && token) {
      const response = await mockGetProfile(token);
      return response as User;
    }
    const response = await axiosClient.get(API_ENDPOINTS.AUTH.GET_PROFILE);
    return response.data;
  },

  // Update user profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 500));
      // Return mock updated user
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const currentUser = JSON.parse(storedUser);
        const updatedUser = { ...currentUser, ...data };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
      }
      throw new Error('User not found');
    }
    const response = await axiosClient.put(API_ENDPOINTS.AUTH.UPDATE_PROFILE, data);
    return response.data;
  },
};

export default authApi;