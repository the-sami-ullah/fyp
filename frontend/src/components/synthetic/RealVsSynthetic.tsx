export {};

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import './RealVsSynthetic.css';

export const RealVsSynthetic: React.FC = () => {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'overlay'>('side-by-side');

  return (
    <div className="real-vs-synthetic">
      <div className="comparison-header">
        <h3>Real vs Synthetic Comparison</h3>
        <div className="view-modes">
          <button className={`mode-btn ${viewMode === 'side-by-side' ? 'active' : ''}`} onClick={() => {
            setViewMode('side-by-side');
            toast('Overlay feature will be coming soon!', { icon: '🚧' });
          }}>
            Side by Side
          </button>
          <button className={`mode-btn ${viewMode === 'overlay' ? 'active' : ''}`} onClick={() => {
            setViewMode('overlay');
            toast('Overlay feature will be coming soon!', { icon: '🚧' });
          }}>
            Overlay
          </button>
        </div>
      </div>

      {viewMode === 'side-by-side' && (
        <div className="side-by-side-comparison">
          <div className="comparison-card">
            <div className="comparison-label">
              <span className="label-badge real">Real X-ray</span>
              <span className="source">Original Dataset</span>
            </div>
            <div className="comparison-image real-image">
              <div className="image-placeholder">
                <span>🦴</span>
                <p>Real Knee X-ray</p>
              </div>
            </div>
            <div className="comparison-stats">
              <div className="stat">Resolution: 512x512</div>
              <div className="stat">Source: OAI Dataset</div>
            </div>
          </div>

          <div className="vs-divider">VS</div>

          <div className="comparison-card">
            <div className="comparison-label">
              <span className="label-badge synthetic">Synthetic X-ray</span>
              <span className="source">GAN Generated</span>
            </div>
            <div className="comparison-image synthetic-image">
              <div className="image-placeholder">
                <span>🎨</span>
                <p>Synthetic X-ray</p>
              </div>
            </div>
            <div className="comparison-stats">
              <div className="stat">Resolution: 512x512</div>
              <div className="stat">FID: 42.3 | SSIM: 0.86</div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'overlay' && (
        <div className="overlay-comparison">
          <div className="overlay-container">
            <div className="overlay-image real"></div>
            <div className="overlay-image synthetic"></div>
            <div className="overlay-control">
              <span>Synthetic Opacity</span>
              <input type="range" min="0" max="1" step="0.1" defaultValue="0.5" />
            </div>
          </div>
          <div className="overlay-stats">
            <div className="stat-item">
              <span>Structural Similarity (SSIM):</span>
              <strong>0.86</strong>
            </div>
            <div className="stat-item">
              <span>Feature Distance (FID):</span>
              <strong>42.3</strong>
            </div>
            <div className="stat-item">
              <span>Clinical Plausibility:</span>
              <strong>85%</strong>
            </div>
          </div>
        </div>
      )}

      <div className="comparison-note">
        <p>💡 Synthetic images are generated using StyleGAN2-ADA trained on 5,000+ real knee X-rays</p>
      </div>
    </div>
  );
};