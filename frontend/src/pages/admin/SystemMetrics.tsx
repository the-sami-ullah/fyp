export {};

import React, { useState, useEffect } from 'react';
import { adminApi, SystemMetrics as SystemMetricsType } from '../../api/adminApi';
// import './SystemMetrics.css';

export const SystemMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetricsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
    const interval = setInterval(loadMetrics, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadMetrics = async () => {
    try {
      const data = await adminApi.getSystemMetrics();
      setMetrics(data);
    } catch (error) {
      console.error('Failed to load metrics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="metrics-loading">
        <div className="spinner"></div>
        <p>Loading system metrics...</p>
      </div>
    );
  }

  if (!metrics) return null;

  return (
    <div className="system-metrics">
      <div className="page-header">
        <h1>System Metrics</h1>
        <p>Real-time system performance monitoring</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-title">CPU Usage</div>
          <div className="metric-value">{metrics.cpuUsage.toFixed(1)}%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${metrics.cpuUsage}%`, background: metrics.cpuUsage > 80 ? '#EF4444' : '#10B981' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Memory Usage</div>
          <div className="metric-value">{metrics.memoryUsage.toFixed(1)}%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${metrics.memoryUsage}%`, background: metrics.memoryUsage > 80 ? '#EF4444' : '#10B981' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Disk Usage</div>
          <div className="metric-value">{metrics.diskUsage.toFixed(1)}%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${metrics.diskUsage}%`, background: metrics.diskUsage > 80 ? '#EF4444' : '#10B981' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Active Users</div>
          <div className="metric-value">{metrics.activeUsers}</div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Total Predictions</div>
          <div className="metric-value">{metrics.totalPredictions.toLocaleString()}</div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Avg Response Time</div>
          <div className="metric-value">{metrics.avgResponseTime.toFixed(1)}s</div>
        </div>

        <div className="metric-card">
          <div className="metric-title">API Calls Today</div>
          <div className="metric-value">{metrics.apiCallsToday.toLocaleString()}</div>
        </div>

        <div className="metric-card">
          <div className="metric-title">Uptime</div>
          <div className="metric-value">{metrics.uptime}</div>
        </div>
      </div>
    </div>
  );
};