export {};

import React from 'react';
import './FilePreview.css';

interface FilePreviewProps {
  file: File;
  previewUrl: string;
  onRemove: () => void;
}

export const FilePreview: React.FC<FilePreviewProps> = ({ file, previewUrl, onRemove }) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="file-preview">
      <div className="preview-header">
        <h4>Selected File</h4>
        <button className="remove-btn" onClick={onRemove}>✕ Remove</button>
      </div>
      <div className="preview-content">
        <div className="preview-image">
          <img src={previewUrl} alt="X-ray preview" />
        </div>
        <div className="file-details">
          <div className="detail-row">
            <span className="detail-label">File Name:</span>
            <span className="detail-value">{file.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">File Size:</span>
            <span className="detail-value">{formatFileSize(file.size)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">File Type:</span>
            <span className="detail-value">{file.type || 'DICOM'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};