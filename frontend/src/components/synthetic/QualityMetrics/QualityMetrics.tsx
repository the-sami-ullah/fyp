export {};

import React, { useState, useEffect } from 'react';
import { syntheticApi, QualityMetrics as QualityMetricsType } from '../../../api/syntheticApi';
import './QualityMetrics.css';

export const QualityMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState<QualityMetricsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        // Mock metrics data since backend feature is coming soon
        // const data = await syntheticApi.getQualityMetrics();
        const data: QualityMetricsType = {
          fid: 42.5,
          ssim: 0.85,
          psnr: 28.4,
          totalImages: 15420,
          lastUpdated: new Date().toISOString()
        };
        setMetrics(data);
      } catch (error) {
        console.error('Failed to load metrics:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadMetrics();
  }, []);

  if (isLoading) {
    return (
      <div className="metrics-skeleton">
        <div className="skeleton-card"></div>
        <div className="skeleton-card"></div>
        <div className="skeleton-card"></div>
        <div className="skeleton-card"></div>
      </div>
    );
  }

  if (!metrics) return null;

  const getFIDStatus = (fid: number) => {
    if (fid <= 50) return { text: 'Excellent', color: '#10B981' };
    if (fid <= 80) return { text: 'Good', color: '#F59E0B' };
    return { text: 'Needs Improvement', color: '#EF4444' };
  };

  const getSSIMStatus = (ssim: number) => {
    if (ssim >= 0.8) return { text: 'Excellent', color: '#10B981' };
    if (ssim >= 0.7) return { text: 'Good', color: '#F59E0B' };
    return { text: 'Needs Improvement', color: '#EF4444' };
  };

  const fidStatus = getFIDStatus(metrics.fid);
  const ssimStatus = getSSIMStatus(metrics.ssim);

  return (
    <div className="quality-metrics">
      <div className="metrics-header">
        <h3>Quality Metrics Dashboard</h3>
        <span className="update-time">Updated: {new Date(metrics.lastUpdated).toLocaleDateString()}</span>
      </div>
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-title">FID Score</div>
          <div className="metric-value" style={{ color: fidStatus.color }}>{metrics.fid.toFixed(1)}</div>
          <div className="metric-status" style={{ background: `${fidStatus.color}20`, color: fidStatus.color }}>
            {fidStatus.text}
          </div>
          <div className="metric-target">Target: &lt;50</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(100, (metrics.fid / 50) * 100)}%`, background: fidStatus.color }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">SSIM Score</div>
          <div className="metric-value" style={{ color: ssimStatus.color }}>{metrics.ssim.toFixed(3)}</div>
          <div className="metric-status" style={{ background: `${ssimStatus.color}20`, color: ssimStatus.color }}>
            {ssimStatus.text}
          </div>
          <div className="metric-target">Target: &gt;0.8</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(metrics.ssim / 1) * 100}%`, background: ssimStatus.color }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">PSNR Score</div>
          <div className="metric-value">{metrics.psnr.toFixed(1)} dB</div>
          <div className="metric-status">Good Quality</div>
          <div className="metric-target">Target: &gt;25 dB</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(metrics.psnr / 35) * 100}%`, background: '#3B82F6' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Total Images</div>
          <div className="metric-value">{metrics.totalImages.toLocaleString()}</div>
          <div className="metric-status">Generated</div>
          <div className="metric-target">+1,234 this month</div>
        </div>
      </div>
    </div>
  );
};