import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface SyntheticImage {
  id: string;
  url: string;
  klGrade: 0 | 1 | 2 | 3 | 4;
  fidScore: number;
  ssimScore: number;
  createdAt: string;
  isVerified: boolean;
}

export interface GenerationRequest {
  klGrade: 0 | 1 | 2 | 3 | 4;
  count: number;
  resolution?: '256x256' | '512x512';
}

export interface GenerationResponse {
  jobId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  images?: SyntheticImage[];
  estimatedTime?: number;
}

export interface QualityMetrics {
  fid: number;
  ssim: number;
  psnr: number;
  totalImages: number;
  lastUpdated: string;
}

export const syntheticApi = {
  // Generate synthetic images
  generateImages: async (request: GenerationRequest): Promise<GenerationResponse> => {
    return { jobId: 'mock', status: 'completed' };
    /*
    const response = await axiosClient.post(API_ENDPOINTS.SYNTHETIC.GENERATE, request);
    return response.data;
    */
  },

  // Get synthetic gallery
  getGallery: async (klGrade?: number): Promise<SyntheticImage[]> => {
    // Return empty array or throw error, the component will handle mock data
    return [];
    /*
    const url = klGrade !== undefined
      ? `${API_ENDPOINTS.SYNTHETIC.GET_GALLERY}?grade=${klGrade}`
      : API_ENDPOINTS.SYNTHETIC.GET_GALLERY;
    const response = await axiosClient.get(url);
    return response.data;
    */
  },

  // Get quality metrics
  getQualityMetrics: async (): Promise<QualityMetrics> => {
    // Return mock data or throw error, the component will handle mock data
    return {
      fid: 0,
      ssim: 0,
      psnr: 0,
      totalImages: 0,
      lastUpdated: new Date().toISOString()
    };
    /*
    const response = await axiosClient.get(API_ENDPOINTS.SYNTHETIC.GET_METRICS);
    return response.data;
    */
  },

  // Compare real vs synthetic
  compareImages: async (realImageId: string, syntheticImageId: string): Promise<any> => {
    const response = await axiosClient.post(API_ENDPOINTS.SYNTHETIC.COMPARE, { realImageId, syntheticImageId });
    return response.data;
  },
};

export default syntheticApi;