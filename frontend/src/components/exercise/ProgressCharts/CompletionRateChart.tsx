export {};

import React from 'react';
import { ExerciseProgress } from '../../../api/exerciseApi';
import './ProgressCharts.css';

interface CompletionRateChartProps {
  data: ExerciseProgress[];
}

export const CompletionRateChart: React.FC<CompletionRateChartProps> = ({ data }) => {
  const completionRates = data.map(day => ({
    date: day.date,
    rate: (day.completedCount / day.totalCount) * 100
  }));

  const averageRate = completionRates.reduce((acc, day) => acc + day.rate, 0) / completionRates.length;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h4>Exercise Completion Rate</h4>
        <div className="chart-stats">
          <span className="average">{averageRate.toFixed(0)}% avg</span>
        </div>
      </div>
      
      <div className="completion-chart-container">
        <div className="chart-y-axis">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>
        <div className="chart-bars-container">
          {completionRates.map((day, index) => (
            <div key={index} className="completion-bar-wrapper">
              <div 
                className="completion-bar" 
                style={{ height: `${day.rate}%` }}
              >
                <span className="completion-value">{Math.round(day.rate)}%</span>
              </div>
              <span className="completion-label">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="chart-footer">
        <div className="legend">
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#2563EB' }}></div>
            <span>Completion Rate</span>
          </div>
        </div>
        <p>Goal: Maintain 80%+ completion rate</p>
      </div>
    </div>
  );
};