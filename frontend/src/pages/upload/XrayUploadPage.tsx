export {};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DragDropZone } from '../../components/image/ImageUpload/DragDropZone';
import { FilePreview } from '../../components/image/ImageUpload/FilePreview';
import { UploadProgress } from '../../components/image/ImageUpload/UploadProgress';
import { MetadataForm } from '../../components/image/ImageUpload/MetadataForm';
import { imageApi, ImageMetadata } from '../../api/imageApi';
import { predictionApi } from '../../api/predictionApi';
import { useAuth } from '../../contexts/AuthContext';
import './XrayUploadPage.css';

import toast from 'react-hot-toast';

export const XrayUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [step, setStep] = useState<'upload' | 'metadata' | 'processing' | 'complete'>('upload');
  const [predictionId, setPredictionId] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setStep('metadata');
  };

  const handleMetadataSubmit = async (metadata: ImageMetadata) => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    setStep('processing');
    setUploadProgress(0);
    
    let progressInterval: NodeJS.Timeout | null = null;
    
    try {
      // 1. Upload X-ray (0% to 50%)
      const uploadResult = await imageApi.uploadXray(selectedFile, (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 50) / progressEvent.total);
          setUploadProgress(percentCompleted);
        }
      });
      
      // 2. Trigger AI Analysis (50% to 90% simulated)
      setUploadProgress(50);
      progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + 2;
        });
      }, 500);
      
      const prediction = await predictionApi.analyzeImage(uploadResult.id);
      
      // Clear interval and force to 100%
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      const analysisId = prediction.analysisId || prediction.id;
      setPredictionId(analysisId || null);
      
      // Wait a brief moment so user sees 100% before switching to complete
      setTimeout(() => {
        setStep('complete');
        // Redirect to results after 1.5 seconds
        setTimeout(() => {
          navigate(`/analysis/${analysisId}`);
        }, 1500);
      }, 500);
      
    } catch (error: any) {
      if (progressInterval) clearInterval(progressInterval);
      console.error('Analysis failed:', error);
      setStep('upload');
      
      const errorMessage = error.response?.data?.error || error.message || '';
      if (errorMessage.toLowerCase().includes('valid knee x-ray') || errorMessage.toLowerCase().includes('valid xray')) {
        toast.error('Please upload a valid knee X-ray. The uploaded image does not appear to be an X-ray.', { duration: 5000 });
      } else if (errorMessage.toLowerCase().includes('size exceeds')) {
        toast.error('File size exceeds the 5MB limit. Please upload a smaller image.');
      } else {
        toast.error(`AI Analysis failed: ${errorMessage || 'Please check if the model server is online.'}`, { duration: 5000 });
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleBack = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setStep('upload');
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1>Upload X-ray Image</h1>
        <p>Upload knee X-ray for AI-powered osteoarthritis analysis</p>
      </div>

      <div className="upload-container">
        {step === 'upload' && (
          <DragDropZone onFileSelect={handleFileSelect} />
        )}

        {step === 'metadata' && previewUrl && (
          <>
            <FilePreview file={selectedFile!} previewUrl={previewUrl} onRemove={handleBack} />
            <MetadataForm onSubmit={handleMetadataSubmit} onBack={handleBack} />
          </>
        )}

        {step === 'processing' && (
          <UploadProgress progress={uploadProgress} />
        )}

        {step === 'complete' && (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Upload Complete!</h3>
            <p>Redirecting to analysis results...</p>
          </div>
        )}
      </div>

      <div className="upload-info">
        <div className="info-card">
          <span className="info-icon">📋</span>
          <h4>Supported Formats</h4>
          <p>DICOM, JPEG, PNG (max 50MB)</p>
        </div>
        <div className="info-card">
          <span className="info-icon">🔒</span>
          <h4>Secure & Private</h4>
          <p>Your data is encrypted and HIPAA compliant</p>
        </div>
        <div className="info-card">
          <span className="info-icon">⚡</span>
          <h4>Fast Analysis</h4>
          <p>Results delivered in under 30 seconds</p>
        </div>
      </div>
    </div>
  );
};