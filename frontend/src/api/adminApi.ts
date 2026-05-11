import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Patient' | 'Clinician' | 'Researcher' | 'Admin';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  lastLogin?: string;
  avatar?: string;
}

export interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  activeUsers: number;
  totalPredictions: number;
  avgResponseTime: number;
  uptime: string;
  apiCallsToday: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: string;
  ipAddress: string;
  status: 'success' | 'failed';
  details?: string;
}

export interface ModelInfo {
  id: string;
  name: string;
  type: 'GAN' | 'CNN' | 'Ensemble';
  version: string;
  status: 'active' | 'training' | 'deprecated' | 'failed';
  accuracy: number;
  fidScore?: number;
  ssimScore?: number;
  createdAt: string;
  trainedBy: string;
}

export const adminApi = {
  // Get all users
  getUsers: async (): Promise<User[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.ADMIN.USERS);
    return response.data;
  },

  // Update user
  updateUser: async (userId: string, data: Partial<User>): Promise<User> => {
    const response = await axiosClient.put(API_ENDPOINTS.ADMIN.USER_BY_ID.replace(':id', userId), data);
    return response.data;
  },

  // Delete user
  deleteUser: async (userId: string): Promise<void> => {
    const response = await axiosClient.delete(API_ENDPOINTS.ADMIN.USER_BY_ID.replace(':id', userId));
    return response.data;
  },

  // Get system metrics
  getSystemMetrics: async (): Promise<SystemMetrics> => {
    const response = await axiosClient.get(API_ENDPOINTS.ADMIN.METRICS);
    return response.data;
  },

  // Get audit logs
  getAuditLogs: async (): Promise<AuditLog[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.ADMIN.AUDIT_LOGS);
    return response.data;
  },

  // Get models
  getModels: async (): Promise<ModelInfo[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.ADMIN.MODELS);
    return response.data;
  },

  // Update model status
  updateModelStatus: async (modelId: string, status: ModelInfo['status']): Promise<ModelInfo> => {
    const response = await axiosClient.patch(`${API_ENDPOINTS.ADMIN.MODELS}/${modelId}`, { status });
    return response.data;
  },

  // Get system health
  getSystemHealth: async (): Promise<{ status: string; components: any }> => {
    const response = await axiosClient.get(API_ENDPOINTS.ADMIN.SYSTEM_HEALTH);
    return response.data;
  },
};

export default adminApi;