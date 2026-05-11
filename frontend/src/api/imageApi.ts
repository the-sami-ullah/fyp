import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface UploadImageResponse {
  id: string;
  fileName: string;
  fileSize: number;
  uploadDate: string;
  previewUrl: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
}

export interface ImageMetadata {
  kneeSide: 'Left' | 'Right';
  painLevel: number;
  imagingDate: string;
  patientId?: string;
  notes?: string;
}

export const imageApi = {
  // Upload image with metadata
  uploadImage: async (file: File, metadata: ImageMetadata): Promise<UploadImageResponse> => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('metadata', JSON.stringify(metadata));
    
    const response = await axiosClient.post(API_ENDPOINTS.IMAGES.UPLOAD, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Specific X-ray upload
  uploadXray: async (file: File, onUploadProgress?: (progressEvent: any) => void): Promise<UploadImageResponse> => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await axiosClient.post(API_ENDPOINTS.IMAGES.UPLOAD_XRAY, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
    return response.data;
  },

  // Get all images for current user
  getUserImages: async (): Promise<UploadImageResponse[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.IMAGES.GET_ALL);
    return response.data;
  },

  // Get single image by ID
  getImageById: async (id: string): Promise<UploadImageResponse> => {
    const response = await axiosClient.get(API_ENDPOINTS.IMAGES.GET_BY_ID.replace(':id', id));
    return response.data;
  },

  // Delete image
  deleteImage: async (id: string): Promise<void> => {
    const response = await axiosClient.delete(API_ENDPOINTS.IMAGES.DELETE.replace(':id', id));
    return response.data;
  },

  // Preprocess image
  preprocessImage: async (id: string): Promise<{ processedUrl: string }> => {
    const response = await axiosClient.post(API_ENDPOINTS.IMAGES.PREPROCESS, { imageId: id });
    return response.data;
  },
};

export default imageApi;