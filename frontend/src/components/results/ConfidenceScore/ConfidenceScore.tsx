export {};

import React from 'react';
import './ConfidenceScore.css';

interface ConfidenceScoreProps {
  confidence: number;
}

export const ConfidenceScore: React.FC<ConfidenceScoreProps> = ({ confidence }) => {
  const getColor = () => {
    if (confidence >= 85) return '#10B981';
    if (confidence >= 70) return '#F59E0B';
    return '#EF4444';
  };

  const getLevel = () => {
    if (confidence >= 85) return 'High Confidence';
    if (confidence >= 70) return 'Medium Confidence';
    return 'Low Confidence';
  };

  return (
    <div className="confidence-score">
      <h4>AI Confidence Score</h4>
      <div className="score-circle" style={{ background: `conic-gradient(${getColor()} 0deg ${confidence * 3.6}deg, #E5E7EB ${confidence * 3.6}deg 360deg)` }}>
        <div className="score-inner">
          <span className="score-value">{confidence}%</span>
        </div>
      </div>
      <p className="score-level" style={{ color: getColor() }}>{getLevel()}</p>
      <p className="score-note">Based on analysis of joint space width and osteophyte formation</p>
    </div>
  );
};