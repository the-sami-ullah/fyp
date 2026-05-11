export {};

import React from 'react';
import './KLGradeDisplay.css';

interface KLGradeDisplayProps {
  grade: number;
  confidence: number;
}

const gradeInfo: Record<number, { label: string; description: string; color: string; severity: string }> = {
  0: { label: 'Healthy', description: 'No signs of osteoarthritis', color: '#10B981', severity: 'Normal' },
  1: { label: 'Doubtful', description: 'Minor joint changes', color: '#34D399', severity: 'Mild' },
  2: { label: 'Minimal', description: 'Early OA changes', color: '#F59E0B', severity: 'Moderate' },
  3: { label: 'Moderate', description: 'Moderate OA changes', color: '#F97316', severity: 'Severe' },
  4: { label: 'Severe', description: 'Advanced OA changes', color: '#EF4444', severity: 'Advanced' },
};

export const KLGradeDisplay: React.FC<KLGradeDisplayProps> = ({ grade, confidence }) => {
  // Clamp grade to 0-4 range
  const safeGrade = Math.max(0, Math.min(4, Math.floor(grade)));
  const info = gradeInfo[safeGrade];

  return (
    <div className="kl-grade-display">
      <div className="grade-header">
        <span className="grade-label">Kellgren-Lawrence Grade</span>
        <span className="grade-confidence">Confidence: {confidence}%</span>
      </div>
      <div className="grade-circle" style={{ borderColor: info.color }}>
        <span className="grade-number">{grade}</span>
        <span className="grade-severity" style={{ color: info.color }}>{info.severity}</span>
      </div>
      <div className="grade-info">
        <h4>{info.label}</h4>
        <p>{info.description}</p>
      </div>
    </div>
  );
};