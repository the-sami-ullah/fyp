export {};

import React from 'react';
import { ExerciseProgress } from '../../../api/exerciseApi';
import './ProgressCharts.css';

interface PainLevelChartProps {
  data: ExerciseProgress[];
}

export const PainLevelChart: React.FC<PainLevelChartProps> = ({ data }) => {
  const hasPainData = data.some(d => d.painLevel !== undefined);
  
  if (!hasPainData) {
    return (
      <div className="chart-card">
        <h4>Pain Level Trend</h4>
        <div className="no-data">
          <p>No pain level data available yet</p>
          <p className="hint">Log your pain levels after exercises to see trends</p>
        </div>
      </div>
    );
  }

  const maxPain = Math.max(...data.map(d => d.painLevel || 0));
  const minPain = Math.min(...data.map(d => d.painLevel || 10));
  const improvement = ((data[0]?.painLevel || 0) - (data[data.length - 1]?.painLevel || 0)) / (data[0]?.painLevel || 1) * 100;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h4>Pain Level Trend</h4>
        <div className="chart-stats">
          <span className={`improvement ${improvement > 0 ? 'positive' : 'negative'}`}>
            {improvement > 0 ? '↓' : '↑'} {Math.abs(improvement).toFixed(0)}%
          </span>
        </div>
      </div>
      
      <div className="pain-chart-container">
        <div className="chart-y-axis">
          <span>10</span>
          <span>8</span>
          <span>6</span>
          <span>4</span>
          <span>2</span>
          <span>0</span>
        </div>
        <div className="chart-bars-container">
          {data.map((day, index) => (
            <div key={index} className="pain-bar-wrapper">
              <div 
                className="pain-bar" 
                style={{ 
                  height: `${((day.painLevel || 0) / 10) * 100}%`,
                  background: (day.painLevel || 0) > 7 ? '#EF4444' : (day.painLevel || 0) > 4 ? '#F59E0B' : '#10B981'
                }}
              >
                <span className="pain-value">{day.painLevel}</span>
              </div>
              <span className="pain-label">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="chart-footer">
        <p>Lower pain levels indicate improvement</p>
      </div>
    </div>
  );
};