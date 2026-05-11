export {};

import React, { useState } from 'react';
import { ReportConfig } from '../../../api/reportApi';
// import './ReportGenerator.css';

interface ReportGeneratorProps {
  onGenerate: (config: ReportConfig) => void;
  isGenerating: boolean;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({ onGenerate, isGenerating }) => {
  const [config, setConfig] = useState<ReportConfig>({
    type: 'clinical',
    format: 'pdf',
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0],
    },
    includeMetrics: ['accuracy', 'predictions', 'users'],
    includeCharts: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(config);
  };

  return (
    <div className="report-generator">
      <h3>Generate Report</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="reportType">Report Type</label>
          <select 
            id="reportType"
            value={config.type} 
            onChange={(e) => setConfig({ ...config, type: e.target.value as any })}
            aria-label="Select report type"
            title="Select report type"
            required
          >
            <option value="clinical">Clinical Report</option>
            <option value="research">Research Summary</option>
            <option value="summary">System Summary</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="reportFormat">Format</label>
          <select 
            id="reportFormat"
            value={config.format} 
            onChange={(e) => setConfig({ ...config, format: e.target.value as any })}
            aria-label="Select report format"
            title="Select report format"
            required
          >
            <option value="pdf">PDF Document</option>
            <option value="csv">CSV Data</option>
            <option value="json">JSON Data</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input 
              id="startDate"
              type="date" 
              value={config.dateRange.start} 
              onChange={(e) => setConfig({ ...config, dateRange: { ...config.dateRange, start: e.target.value } })}
              aria-label="Select start date"
              title="Select start date"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input 
              id="endDate"
              type="date" 
              value={config.dateRange.end} 
              onChange={(e) => setConfig({ ...config, dateRange: { ...config.dateRange, end: e.target.value } })}
              aria-label="Select end date"
              title="Select end date"
              required
            />
          </div>
        </div>

        <fieldset className="form-group">
          <legend>Include Metrics</legend>
          <div className="checkbox-group">
            <label>
              <input 
                type="checkbox" 
                checked={config.includeMetrics.includes('accuracy')} 
                onChange={(e) => {
                  const newMetrics = e.target.checked ? [...config.includeMetrics, 'accuracy'] : config.includeMetrics.filter(m => m !== 'accuracy');
                  setConfig({ ...config, includeMetrics: newMetrics });
                }}
                aria-label="Include model accuracy metrics"
              /> 
              Model Accuracy
            </label>
            <label>
              <input 
                type="checkbox" 
                checked={config.includeMetrics.includes('predictions')} 
                onChange={(e) => {
                  const newMetrics = e.target.checked ? [...config.includeMetrics, 'predictions'] : config.includeMetrics.filter(m => m !== 'predictions');
                  setConfig({ ...config, includeMetrics: newMetrics });
                }}
                aria-label="Include prediction history metrics"
              /> 
              Prediction History
            </label>
            <label>
              <input 
                type="checkbox" 
                checked={config.includeMetrics.includes('users')} 
                onChange={(e) => {
                  const newMetrics = e.target.checked ? [...config.includeMetrics, 'users'] : config.includeMetrics.filter(m => m !== 'users');
                  setConfig({ ...config, includeMetrics: newMetrics });
                }}
                aria-label="Include user activity metrics"
              /> 
              User Activity
            </label>
          </div>
        </fieldset>

        <div className="form-group">
          <label>
            <input 
              type="checkbox" 
              checked={config.includeCharts} 
              onChange={(e) => setConfig({ ...config, includeCharts: e.target.checked })}
              aria-label="Include charts in report"
            /> 
            Include Charts
          </label>
        </div>

        <button 
          type="submit" 
          className="generate-btn" 
          disabled={isGenerating}
          aria-label={isGenerating ? 'Generating report, please wait' : 'Generate report'}
          aria-busy={isGenerating}
        >
          {isGenerating ? 'Generating...' : '📄 Generate Report'}
        </button>
      </form>
    </div>
  );
};