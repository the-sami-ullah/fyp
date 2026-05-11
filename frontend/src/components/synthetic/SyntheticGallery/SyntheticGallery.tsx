export {};

import React, { useState } from 'react';
import { SyntheticImage } from '../../../api/syntheticApi';
import toast from 'react-hot-toast';
import './SyntheticGallery.css';

interface SyntheticGalleryProps {
  images: SyntheticImage[];
  isLoading: boolean;
  onRefresh: () => void;
}

export const SyntheticGallery: React.FC<SyntheticGalleryProps> = ({ 
  images, 
  isLoading, 
  onRefresh 
}) => {
  const [selectedImage, setSelectedImage] = useState<SyntheticImage | null>(null);

  const getGradeColor = (grade: number) => {
    const colors = { 0: '#10B981', 1: '#34D399', 2: '#F59E0B', 3: '#F97316', 4: '#EF4444' };
    return colors[grade as keyof typeof colors] || '#6B7280';
  };

  if (isLoading) {
    return (
      <div className="gallery-loading">
        <div className="spinner"></div>
        <p>Loading synthetic images...</p>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="gallery-empty">
        <div className="empty-icon">🎨</div>
        <h3>No synthetic images found</h3>
        <p>Generate new images using the "Generate New" tab</p>
        <button className="btn-primary" onClick={onRefresh}>Refresh</button>
      </div>
    );
  }

  return (
    <div className="synthetic-gallery">
      <div className="gallery-header">
        <h3>Synthetic Image Gallery</h3>
        <span className="image-count">{images.length} images</span>
      </div>

      <div className="gallery-grid">
        {images.map((image) => (
          <div 
            key={image.id} 
            className="gallery-card"
            onClick={() => setSelectedImage(image)}
          >
            <div className="image-placeholder" style={{ background: `linear-gradient(135deg, ${getGradeColor(image.klGrade)}40, #1F2937)` }}>
              <span className="placeholder-icon">🦴</span>
            </div>
            <div className="image-info">
              <div className="image-grade" style={{ background: getGradeColor(image.klGrade) }}>
                KL-{image.klGrade}
              </div>
              <div className="image-metrics">
                <span>FID: {image.fidScore?.toFixed(1) || 'N/A'}</span>
                <span>SSIM: {image.ssimScore?.toFixed(2) || 'N/A'}</span>
              </div>
              {image.isVerified && <span className="verified-badge">✓ Verified</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for selected image */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)}>✕</button>
            <div className="modal-image">
              <div className="large-placeholder" style={{ background: `linear-gradient(135deg, ${getGradeColor(selectedImage.klGrade)}40, #1F2937)` }}>
                <span>🦴</span>
              </div>
            </div>
            <div className="modal-details">
              <h3>KL Grade: {selectedImage.klGrade}</h3>
              <div className="detail-row">
                <span>FID Score:</span>
                <strong>{selectedImage.fidScore?.toFixed(1) || 'N/A'}</strong>
              </div>
              <div className="detail-row">
                <span>SSIM Score:</span>
                <strong>{selectedImage.ssimScore?.toFixed(3) || 'N/A'}</strong>
              </div>
              <div className="detail-row">
                <span>Created:</span>
                <strong>{new Date(selectedImage.createdAt).toLocaleDateString()}</strong>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <strong>{selectedImage.isVerified ? '✓ Verified' : 'Pending Review'}</strong>
              </div>
              <div className="modal-actions" style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <button className="btn-primary" style={{ flex: 1 }} onClick={() => toast('Download feature will be coming soon!', { icon: '🚧' })}>Download</button>
                <button className="btn-secondary" style={{ flex: 1 }} onClick={() => toast('Add to dataset feature will be coming soon!', { icon: '🚧' })}>Add to Dataset</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};