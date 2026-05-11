export {};

import React from 'react';
import './UploadProgress.css';

interface UploadProgressProps {
  progress: number;
  status?: 'uploading' | 'processing' | 'complete';
}

export const UploadProgress: React.FC<UploadProgressProps> = ({ 
  progress, 
  status = 'uploading' 
}) => {
  const getStatusText = () => {
    switch (status) {
      case 'uploading': return 'Uploading image...';
      case 'processing': return 'Processing with AI...';
      case 'complete': return 'Complete!';
      default: return 'Uploading...';
    }
  };

  return (
    <div className="upload-progress">
      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-info">
        <span className="progress-status">{getStatusText()}</span>
        <span className="progress-percentage">{progress}%</span>
      </div>
      {progress < 100 && (
        <div className="progress-steps">
          <div className={`step ${progress >= 30 ? 'active' : ''}`}>
            <span>1</span> Uploading
          </div>
          <div className={`step ${progress >= 60 ? 'active' : ''}`}>
            <span>2</span> Preprocessing
          </div>
          <div className={`step ${progress >= 90 ? 'active' : ''}`}>
            <span>3</span> AI Analysis
          </div>
        </div>
      )}
    </div>
  );
};