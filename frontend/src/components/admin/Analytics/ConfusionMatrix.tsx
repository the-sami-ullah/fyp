export {};

import React from 'react';
import './ConfusionMatrix.css';

export const ConfusionMatrix: React.FC = () => {
  // Mock confusion matrix data
  const matrix = [
    [45, 3, 1, 0, 0],
    [4, 42, 3, 1, 0],
    [1, 4, 40, 4, 1],
    [0, 1, 5, 38, 6],
    [0, 0, 2, 5, 43],
  ];
  
  const labels = ['KL-0', 'KL-1', 'KL-2', 'KL-3', 'KL-4'];

  return (
    <div className="confusion-matrix">
      <h4>Confusion Matrix</h4>
      <p>Model prediction accuracy by KL Grade</p>
      <div className="matrix-container">
        <div className="matrix-header">
          <div className="corner"></div>
          {labels.map(label => (
            <div key={label} className="matrix-label predicted">{label}</div>
          ))}
        </div>
        {matrix.map((row, i) => (
          <div key={i} className="matrix-row">
            <div className="matrix-label actual">{labels[i]}</div>
            {row.map((value, j) => (
              <div 
                key={j} 
                className="matrix-cell"
                style={{ 
                  backgroundColor: `rgba(37, 99, 235, ${value / 50})`,
                  color: value > 25 ? 'white' : '#1F2937'
                }}
              >
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="matrix-accuracy">
        <span>Overall Accuracy: 89.5%</span>
      </div>
    </div>
  );
};