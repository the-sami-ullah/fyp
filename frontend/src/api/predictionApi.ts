import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface PredictionRequest {
  imageId: string;
}

export interface PredictionResult {
  id?: string;
  analysisId?: string;
  imageId?: string;
  imageUrl?: string;
  klGrade: number;
  confidence: number;
  label?: string;
  status?: string;
  message?: string;
  jointSpaceWidth?: number;
  osteophyteSize?: number;
  heatmapUrl?: string;
  recommendations?: string[];
  createdAt?: string;
}

export interface PredictionHistory {
  id: string;
  date: string;
  klGrade: number;
  confidence: number;
  imageUrl: string;
}

export const predictionApi = {
  // Analyze single image
  analyzeImage: async (imageId: string): Promise<PredictionResult> => {
    const response = await axiosClient.post(API_ENDPOINTS.PREDICTION.ANALYZE, { imageId });
    return response.data;
  },

  // Get prediction result by ID
  getPredictionResult: async (id: string): Promise<PredictionResult> => {
    const response = await axiosClient.get(API_ENDPOINTS.PREDICTION.GET_RESULT.replace(':id', id));
    return response.data;
  },

  // Get prediction history for user
  getPredictionHistory: async (): Promise<PredictionHistory[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.PREDICTION.GET_HISTORY);
    return response.data;
  },
};

export default predictionApi;