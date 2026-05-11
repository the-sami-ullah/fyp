export {};

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import './DragDropZone.css';

interface DragDropZoneProps {
  onFileSelect: (file: File) => void;
  accept?: string[];
  maxSize?: number;
}

export const DragDropZone: React.FC<DragDropZoneProps> = ({
  onFileSelect,
  accept = ['image/jpeg', 'image/png', 'image/dicom'],
  maxSize = 50 * 1024 * 1024, // 50MB
}) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError(null);
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0].code === 'file-too-large') {
        setError('File is too large. Maximum size is 50MB.');
      } else if (rejection.errors[0].code === 'file-invalid-type') {
        setError('Invalid file type. Please upload JPEG, PNG, or DICOM files.');
      }
      return;
    }
    
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'application/dicom': ['.dcm', '.dicom'],
    },
    maxSize,
    multiple: false,
  });

  return (
    <div className="drag-drop-zone">
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'drag-active' : ''} ${error ? 'has-error' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="dropzone-content">
          <div className="upload-icon">📷</div>
          <h3>{isDragActive ? 'Drop your X-ray here' : 'Drag & drop your X-ray here'}</h3>
          <p>or click to browse</p>
          <div className="file-info">
            <span>Supported: JPEG, PNG, DICOM</span>
            <span>Max size: 50MB</span>
          </div>
        </div>
      </div>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};