export {};

import React from 'react';
import './ClinicalRecommendations.css';

interface ClinicalRecommendationsProps {
  recommendations: string[];
  grade: number;
}

const gradeIcons = {
  0: '✅',
  1: '⚠️',
  2: '⚠️',
  3: '🔴',
  4: '🔴',
};

export const ClinicalRecommendations: React.FC<ClinicalRecommendationsProps> = ({ 
  recommendations, 
  grade 
}) => {
  return (
    <div className="clinical-recommendations">
      <div className="rec-header">
        <span className="rec-icon">{gradeIcons[grade as keyof typeof gradeIcons]}</span>
        <div>
          <h4>Clinical Recommendations</h4>
          <p>Based on KL Grade {grade} analysis</p>
        </div>
      </div>
      
      <div className="rec-list">
        {recommendations.map((rec, index) => (
          <div key={index} className="rec-item">
            <span className="rec-bullet">{index + 1}</span>
            <span className="rec-text">{rec}</span>
          </div>
        ))}
      </div>

      <div className="rec-footer">
        <p className="rec-disclaimer">
          ⚠️ These recommendations are AI-generated and should be reviewed by a qualified healthcare professional.
        </p>
        <button className="share-btn" onClick={() => window.print()}>
          📄 Share with Doctor
        </button>
      </div>
    </div>
  );
};