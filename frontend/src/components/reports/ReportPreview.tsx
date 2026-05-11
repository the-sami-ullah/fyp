export {};

import React from 'react';
import { ReportData } from '../../api/reportApi';
// import './ReportPreview.css';

interface ReportPreviewProps {
  report: ReportData | null;
  onDownload: (reportId: string) => void;
  onClose: () => void;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({ report, onDownload, onClose }) => {
  if (!report) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    // Only close if clicking the overlay itself, not the preview content
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="report-preview-overlay" 
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Report preview: ${report.title}`}
    >
      <div className="report-preview">
        <div className="preview-header">
          <h3 id="report-preview-title">{report.title}</h3>
          <button 
            className="close-btn" 
            onClick={onClose}
            aria-label="Close preview"
            title="Close preview"
          >
            ✕
          </button>
        </div>
        <div className="preview-content">
          <div className="report-meta" role="region" aria-label="Report metadata">
            <div>Generated: {new Date(report.generatedAt).toLocaleString()}</div>
            <div>By: {report.generatedBy}</div>
            <div>Size: {(report.size / 1024 / 1024).toFixed(1)} MB</div>
          </div>
          <div className="report-placeholder">
            <div className="placeholder-icon" aria-hidden="true">📄</div>
            <p>Report preview will be available in the full version</p>
          </div>
        </div>
        <div className="preview-footer">
          <button 
            className="download-btn" 
            onClick={() => onDownload(report.id)}
            aria-label={`Download ${report.title}`}
            title={`Download ${report.title}`}
          >
            📥 Download Report
          </button>
          <button 
            className="close-btn-secondary" 
            onClick={onClose}
            aria-label="Close preview"
            title="Close preview"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};