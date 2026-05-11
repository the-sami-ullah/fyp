export {};

import React from 'react';
// import './ROCCurve.css';

export const ROCCurve: React.FC = () => {
  // Mock ROC curve data points
  const points = [
    { fpr: 0.0, tpr: 0.0 },
    { fpr: 0.05, tpr: 0.45 },
    { fpr: 0.1, tpr: 0.65 },
    { fpr: 0.15, tpr: 0.78 },
    { fpr: 0.2, tpr: 0.85 },
    { fpr: 0.3, tpr: 0.91 },
    { fpr: 0.4, tpr: 0.95 },
    { fpr: 0.5, tpr: 0.97 },
    { fpr: 0.7, tpr: 0.99 },
    { fpr: 1.0, tpr: 1.0 },
  ];

  const auc = 0.94;

  return (
    <div className="roc-curve">
      <h4>ROC Curve</h4>
      <p>Area Under Curve (AUC): {auc * 100}%</p>
      <div className="curve-container">
        <svg viewBox="0 0 300 300" className="roc-svg">
          {/* Grid lines */}
          <line x1="40" y1="260" x2="260" y2="260" stroke="#E5E7EB" strokeWidth="1" />
          <line x1="40" y1="40" x2="40" y2="260" stroke="#E5E7EB" strokeWidth="1" />
          
          {/* Diagonal line (random classifier) */}
          <line x1="40" y1="260" x2="260" y2="40" stroke="#F3F4F6" strokeWidth="1.5" strokeDasharray="5,5" />
          
          {/* ROC Curve */}
          <polyline
            points={points.map(p => {
              const x = 40 + (p.fpr * 220);
              const y = 260 - (p.tpr * 220);
              return `${x},${y}`;
            }).join(' ')}
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
          />
          
          {/* Fill under curve */}
          <polygon
            points={`40,260 ${points.map(p => {
              const x = 40 + (p.fpr * 220);
              const y = 260 - (p.tpr * 220);
              return `${x},${y}`;
            }).join(' ')} 260,260`}
            fill="rgba(37, 99, 235, 0.1)"
          />
          
          {/* Axes labels */}
          <text x="150" y="285" textAnchor="middle" fontSize="10" fill="#6B7280">False Positive Rate</text>
          <text x="15" y="150" textAnchor="middle" fontSize="10" fill="#6B7280" transform="rotate(-90, 15, 150)">True Positive Rate</text>
        </svg>
      </div>
      <div className="roc-stats">
        <div className="stat">
          <span>Sensitivity:</span>
          <strong>91%</strong>
        </div>
        <div className="stat">
          <span>Specificity:</span>
          <strong>96%</strong>
        </div>
        <div className="stat">
          <span>F1 Score:</span>
          <strong>92%</strong>
        </div>
      </div>
    </div>
  );
};