export {};

import React, { useState, useEffect } from 'react';
import { adminApi, SystemMetrics, ModelInfo } from '../../api/adminApi';
import { ConfusionMatrix } from '../../components/admin/Analytics/ConfusionMatrix';
import { ROCCurve } from '../../components/admin/Analytics/ROCCurve';
import './AdminDashboard.css';

export const AdminDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'health'>('overview');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [metricsData, modelsData] = await Promise.all([
        adminApi.getSystemMetrics(),
        adminApi.getModels(),
      ]);
      setMetrics(metricsData);
      setModels(modelsData);
    } catch (error) {
      console.error('Failed to load admin data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>System overview and analytics</p>
      </div>

      {/* Metrics Grid */}
      {metrics && (
        <div className="metrics-grid-admin">
          <div className="metric-card">
            <div className="metric-icon">👥</div>
            <div className="metric-info">
              <div className="metric-value">{metrics.activeUsers}</div>
              <div className="metric-label">Active Users</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">📊</div>
            <div className="metric-info">
              <div className="metric-value">{metrics.totalPredictions.toLocaleString()}</div>
              <div className="metric-label">Total Predictions</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">⚡</div>
            <div className="metric-info">
              <div className="metric-value">{metrics.avgResponseTime.toFixed(1)}s</div>
              <div className="metric-label">Avg Response Time</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">📞</div>
            <div className="metric-info">
              <div className="metric-value">{metrics.apiCallsToday.toLocaleString()}</div>
              <div className="metric-label">API Calls Today</div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          📊 Overview
        </button>
        <button className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          📈 Analytics
        </button>
        <button className={`tab-btn ${activeTab === 'health' ? 'active' : ''}`} onClick={() => setActiveTab('health')}>
          🏥 System Health
        </button>
      </div>

      {/* Tab Content */}
      <div className="admin-tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            {/* System Resources */}
            <div className="resources-section">
              <h3>System Resources</h3>
              <div className="resources-grid">
                <div className="resource-item">
                  <span>CPU Usage</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${metrics?.cpuUsage}%`, background: metrics && metrics.cpuUsage > 80 ? '#EF4444' : '#10B981' }}></div>
                  </div>
                  <span>{metrics?.cpuUsage.toFixed(1)}%</span>
                </div>
                <div className="resource-item">
                  <span>Memory Usage</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${metrics?.memoryUsage}%`, background: metrics && metrics.memoryUsage > 80 ? '#EF4444' : '#10B981' }}></div>
                  </div>
                  <span>{metrics?.memoryUsage.toFixed(1)}%</span>
                </div>
                <div className="resource-item">
                  <span>Disk Usage</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${metrics?.diskUsage}%`, background: metrics && metrics.diskUsage > 80 ? '#EF4444' : '#10B981' }}></div>
                  </div>
                  <span>{metrics?.diskUsage.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            {/* Model Status */}
            <div className="models-section">
              <h3>Model Status</h3>
              <div className="models-list">
                {models.map((model) => (
                  <div key={model.id} className="model-status-card">
                    <div className="model-info">
                      <div className="model-name">{model.name}</div>
                      <div className="model-version">{model.version}</div>
                    </div>
                    <div className={`model-status-badge ${model.status}`}>
                      {model.status}
                    </div>
                    <div className="model-metrics">
                      {model.accuracy > 0 && <span>🎯 {model.accuracy}%</span>}
                      {model.fidScore && <span>📊 FID: {model.fidScore}</span>}
                      {model.ssimScore && <span>📈 SSIM: {model.ssimScore}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="analytics-tab">
            <div className="charts-row">
              <ConfusionMatrix />
              <ROCCurve />
            </div>
          </div>
        )}

        {activeTab === 'health' && (
          <div className="health-tab">
            <div className="health-status">
              <div className="health-item healthy">
                <span>✅ Database</span>
                <span>Operational</span>
              </div>
              <div className="health-item healthy">
                <span>✅ API Server</span>
                <span>Operational</span>
              </div>
              <div className="health-item healthy">
                <span>✅ AI Service</span>
                <span>Operational</span>
              </div>
              <div className="health-item warning">
                <span>⚠️ Storage</span>
                <span>85% Used</span>
              </div>
            </div>
            <div className="uptime-info">
              <h4>System Uptime</h4>
              <p>{metrics?.uptime}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};