import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface ReportConfig {
  type: 'clinical' | 'research' | 'summary';
  format: 'pdf' | 'csv' | 'json';
  dateRange: {
    start: string;
    end: string;
  };
  includeMetrics: string[];
  includeCharts: boolean;
}

export interface ReportData {
  id: string;
  title: string;
  generatedAt: string;
  generatedBy: string;
  url: string;
  size: number;
}

export const reportApi = {
  // Generate report
  generateReport: async (config: ReportConfig): Promise<ReportData> => {
    const response = await axiosClient.post(API_ENDPOINTS.REPORTS.GENERATE, config);
    return response.data;
  },

  // Get all reports
  getReports: async (): Promise<ReportData[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.REPORTS.GET_ALL);
    return response.data;
  },

  // Download report
  downloadReport: async (reportId: string): Promise<Blob> => {
    const response = await axiosClient.get(API_ENDPOINTS.REPORTS.DOWNLOAD.replace(':id', reportId), {
      responseType: 'blob',
    });
    return response.data;
  },

  // Delete report
  deleteReport: async (reportId: string): Promise<void> => {
    const response = await axiosClient.delete(`${API_ENDPOINTS.REPORTS.GET_ALL}/${reportId}`);
    return response.data;
  },
};

export default reportApi;