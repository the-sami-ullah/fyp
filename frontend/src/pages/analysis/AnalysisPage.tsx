export {};

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { KLGradeDisplay } from '../../components/results/KLGradeDisplay/KLGradeDisplay';
import { ConfidenceScore } from '../../components/results/ConfidenceScore/ConfidenceScore';
import { HeatmapOverlay } from '../../components/results/HeatmapOverlay/HeatmapOverlay';
import { ComparativeView } from '../../components/results/ComparativeView/ComparativeView';
import { ClinicalRecommendations } from '../../components/results/ClinicalRecommendations';
import { predictionApi, PredictionResult } from '../../api/predictionApi';
import toast from 'react-hot-toast';
import './AnalysisPage.css';

export const AnalysisPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'recommendations'>('overview');
  const [isDownloading, setIsDownloading] = useState(false);
  const [severityWidth, setSeverityWidth] = useState(0);

  useEffect(() => {
    if (result) {
      setTimeout(() => {
        setSeverityWidth(Math.max(5, (result.klGrade / 4) * 100));
      }, 100);
    }
  }, [result]);

  useEffect(() => {
    const fetchResult = async () => {
      if (id) {
        try {
          // Simulate loading delay for better UX
          await new Promise(resolve => setTimeout(resolve, 500));
          const data = await predictionApi.getPredictionResult(id);
          setResult(data);
        } catch (error) {
          console.error('Failed to fetch result:', error);
        } finally {
          setIsLoading(false);
        }
      } else {
        // If no ID, redirect to upload
        navigate('/upload');
      }
    };
    fetchResult();
  }, [id, navigate]);

  const handleDownloadReport = async () => {
    toast('This feature will be coming soon!', { icon: '🚧' });
  };

  if (isLoading) {
    return (
      <div className="analysis-loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
        <div className="loading-text">
          <h3>Analyzing your X-ray...</h3>
          <p>Our AI is processing the image and generating insights</p>
        </div>
        <div className="loading-steps">
          <div className="step active">
            <span className="step-icon">📷</span>
            <span>Image Processing</span>
          </div>
          <div className="step">
            <span className="step-icon">🧠</span>
            <span>AI Analysis</span>
          </div>
          <div className="step">
            <span className="step-icon">📊</span>
            <span>Generating Results</span>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="analysis-error">
        <div className="error-icon">🔍</div>
        <h2>Analysis Result Not Found</h2>
        <p>The analysis you're looking for doesn't exist or has been removed.</p>
        <div className="error-actions">
          <button className="btn-primary" onClick={() => navigate('/upload')}>
            Upload New X-ray
          </button>
          <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="analysis-page">
      {/* Header */}
      <div className="analysis-header">
        <div>
          <h1>Analysis Results</h1>
          <p>AI-powered osteoarthritis assessment for knee X-ray</p>
        </div>
        <div className="header-actions">
          <button className="action-btn secondary" onClick={() => navigate('/upload')}>
            + New Analysis
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate('/dashboard')}>Dashboard</span>
        <span>/</span>
        <span onClick={() => navigate('/upload')}>Upload</span>
        <span>/</span>
        <span className="active">Analysis Results</span>
      </div>

      {/* Main Results Grid */}
      <div className="results-grid">
        {/* Left Column - Grade & Confidence */}
        <div className="results-card">
          <KLGradeDisplay grade={result.klGrade} confidence={result.confidence} />
          <div className="divider"></div>
          <ConfidenceScore confidence={result.confidence} />
        </div>

        {/* Right Column - Heatmap */}
        <div className="results-card" style={{ padding: 0, overflow: 'hidden' }}>
          <HeatmapOverlay 
            imageUrl={result.imageUrl || result.heatmapUrl || ''} 
            grade={result.klGrade}
          />
        </div>
      </div>

      {/* Quantitative Metrics */}
      <div className="metrics-card">
        <h3>Quantitative Measurements</h3>
        <div className="metrics-grid">
          <div className="metric-item">
            <div className="metric-icon">📏</div>
            <div className="metric-info">
              <span className="metric-label">Joint Space Width</span>
              <span className="metric-value">{(result.jointSpaceWidth || 0).toFixed(1)} mm</span>
              <span className={`metric-status ${(result.jointSpaceWidth || 0) > 3 ? 'normal' : 'abnormal'}`}>
                {(result.jointSpaceWidth || 0) > 3 ? 'Normal Range' : 'Below Normal'}
              </span>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">🦴</div>
            <div className="metric-info">
              <span className="metric-label">Osteophyte Size</span>
              <span className="metric-value">{(result.osteophyteSize || 0).toFixed(1)} mm</span>
              <span className={`metric-status ${(result.osteophyteSize || 0) < 2 ? 'normal' : 'abnormal'}`}>
                {(result.osteophyteSize || 0) < 2 ? 'Normal' : 'Elevated'}
              </span>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">🎯</div>
            <div className="metric-info">
              <span className="metric-label">Analysis Date</span>
              <span className="metric-value">{result.createdAt ? new Date(result.createdAt).toLocaleDateString() : 'N/A'}</span>
              <span className="metric-status">Completed</span>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">🔬</div>
            <div className="metric-info">
              <span className="metric-label">Model Version</span>
              <span className="metric-value">ResNet-50 v2.1</span>
              <span className="metric-status">Latest</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs-header">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'comparison' ? 'active' : ''}`}
            onClick={() => setActiveTab('comparison')}
          >
            🔬 Comparative View
          </button>
          <button 
            className={`tab-btn ${activeTab === 'recommendations' ? 'active' : ''}`}
            onClick={() => setActiveTab('recommendations')}
          >
            💊 Clinical Recommendations
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-tab" style={{ padding: '24px', background: '#FFFFFF', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <h4 style={{ fontSize: '18px', color: '#1A1F36', marginBottom: '16px', borderBottom: '1px solid #EDF2F7', paddingBottom: '12px' }}>Analysis Summary</h4>
              <p style={{ lineHeight: '1.6', fontSize: '15px', color: '#374151' }}>
                The AI model has detected <strong>{result.klGrade <= 1 ? 'minimal' : result.klGrade <= 2 ? 'moderate' : 'significant'}</strong> osteoarthritic changes in the knee joint. 
                Based on the analysis, the joint space width is estimated at <strong>{(result.jointSpaceWidth || 0).toFixed(1)} mm</strong> 
                {(result.jointSpaceWidth || 0) < 3 ? ' (indicating narrowing)' : ' (within normal limits)'}. 
                {(result.osteophyteSize || 0) > 2 ? ` Osteophyte (bone spur) formation is present, estimated at ${(result.osteophyteSize || 0).toFixed(1)} mm.` : ' No significant osteophyte formation detected.'}
              </p>
              <div className="severity-indicator" style={{ marginTop: '24px', padding: '20px', background: '#F8FAFE', borderRadius: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#1A1F36' }}>
                  <span>Disease Severity</span>
                  <span>KL Grade {result.klGrade}</span>
                </div>
                <div className="severity-bar" style={{ height: '8px', background: '#EDF2F7', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div className="severity-fill" style={{ 
                    width: `${severityWidth}%`, 
                    height: '100%', 
                    background: result.klGrade <= 1 ? '#10B981' : result.klGrade <= 2 ? '#F59E0B' : '#EF4444',
                    borderRadius: '4px',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
                <div className="severity-labels" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6B7280' }}>
                  <span style={{ fontWeight: result.klGrade === 0 ? 600 : 400, color: result.klGrade === 0 ? '#10B981' : '#6B7280' }}>Normal</span>
                  <span style={{ fontWeight: result.klGrade === 1 ? 600 : 400, color: result.klGrade === 1 ? '#10B981' : '#6B7280' }}>Mild</span>
                  <span style={{ fontWeight: result.klGrade === 2 ? 600 : 400, color: result.klGrade === 2 ? '#F59E0B' : '#6B7280' }}>Moderate</span>
                  <span style={{ fontWeight: result.klGrade === 3 ? 600 : 400, color: result.klGrade === 3 ? '#EF4444' : '#6B7280' }}>Severe</span>
                  <span style={{ fontWeight: result.klGrade === 4 ? 600 : 400, color: result.klGrade === 4 ? '#EF4444' : '#6B7280' }}>Advanced</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'comparison' && (
            <ComparativeView 
              originalUrl={result.imageUrl} 
              enhancedUrl={result.heatmapUrl || result.imageUrl} 
            />
          )}

          {activeTab === 'recommendations' && (
            <ClinicalRecommendations recommendations={result.recommendations || []} grade={result.klGrade} />
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
        <button 
          className="btn-primary" 
          onClick={handleDownloadReport}
          disabled={isDownloading}
        >
          {isDownloading ? 'Generating...' : '📄 Download Report'}
        </button>
        <button className="btn-outline" onClick={() => window.print()}>
          🖨️ Print Results
        </button>
      </div>

      {/* Disclaimer */}
      <div className="disclaimer">
        <p>
          ⚠️ <strong>Medical Disclaimer:</strong> This analysis is generated by an AI model and is intended 
          for research and educational purposes only. It should not replace professional medical advice, 
          diagnosis, or treatment. Always consult with a qualified healthcare provider for medical decisions.
        </p>
      </div>
    </div>
  );
};