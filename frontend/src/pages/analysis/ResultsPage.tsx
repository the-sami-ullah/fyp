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
import './ResultsPage.css';

export const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'recommendations'>('overview');

  useEffect(() => {
    const fetchResult = async () => {
      if (id) {
        try {
          const data = await predictionApi.getPredictionResult(id);
          setResult(data);
        } catch (error) {
          console.error('Failed to fetch result:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchResult();
  }, [id]);

  if (isLoading) {
    return (
      <div className="results-loading">
        <div className="spinner"></div>
        <p>Loading analysis results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="results-error">
        <h2>Result not found</h2>
        <button onClick={() => navigate('/upload')}>Upload New X-ray</button>
      </div>
    );
  }

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>Analysis Results</h1>
        <p>AI-powered osteoarthritis assessment</p>
      </div>

      <div className="results-grid">
        {/* Left Column - Grade & Confidence */}
        <div className="results-left">
          <KLGradeDisplay grade={result.klGrade} confidence={result.confidence} />
          <ConfidenceScore confidence={result.confidence} />
        </div>

        {/* Right Column - Heatmap */}
        <div className="results-right">
          <HeatmapOverlay 
            imageUrl={result.heatmapUrl || ''} 
            grade={result.klGrade}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="results-tabs">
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
          💊 Recommendations
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">Joint Space Width</span>
                <span className="metric-value">{(result.jointSpaceWidth || 0).toFixed(1)} mm</span>
                <span className="metric-status normal">Normal range: 3-5mm</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Osteophyte Size</span>
                <span className="metric-value">{(result.osteophyteSize || 0).toFixed(1)} mm</span>
                <span className="metric-status warning">Above normal</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comparison' && (
          <ComparativeView />
        )}

        {activeTab === 'recommendations' && (
          <ClinicalRecommendations recommendations={result.recommendations || []} grade={result.klGrade} />
        )}
      </div>

      <div className="results-actions">
        <button className="action-btn secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
        <button className="action-btn primary" onClick={() => toast('This feature will be coming soon!', { icon: '🚧' })}>
          📄 Download Report
        </button>
        <button className="action-btn outline" onClick={() => navigate('/upload')}>
          📷 New Analysis
        </button>
      </div>
    </div>
  );
};