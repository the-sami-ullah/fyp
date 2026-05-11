export {};

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import './GenerationControls.css';

interface GenerationControlsProps {
  onGenerate: (klGrade: number, count: number) => void;
  isGenerating: boolean;
}

export const GenerationControls: React.FC<GenerationControlsProps> = ({ 
  onGenerate, 
  isGenerating 
}) => {
  const [klGrade, setKlGrade] = useState<0 | 1 | 2 | 3 | 4>(2);
  const [count, setCount] = useState(10);
  const [estimatedTime, setEstimatedTime] = useState(20);

  const handleCountChange = (newCount: number) => {
    setCount(newCount);
    setEstimatedTime(newCount * 2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast('Synthetic generation feature will be coming soon!', { icon: '🚧' });
    // onGenerate(klGrade, count);
  };

  const gradeInfo = {
    0: { label: 'Healthy', description: 'Generate normal knee X-rays', color: '#10B981' },
    1: { label: 'Doubtful', description: 'Generate mild OA cases', color: '#34D399' },
    2: { label: 'Minimal', description: 'Generate moderate OA cases', color: '#F59E0B' },
    3: { label: 'Moderate', description: 'Generate severe OA cases', color: '#F97316' },
    4: { label: 'Severe', description: 'Generate advanced OA cases', color: '#EF4444' },
  };

  return (
    <div className="generation-controls">
      <div className="controls-header">
        <h3>Generate Synthetic Images</h3>
        <p>Use GAN technology to create realistic knee X-rays</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>KL Grade (Osteoarthritis Severity)</label>
          <div className="grade-selector">
            {([0, 1, 2, 3, 4] as const).map((grade) => (
              <button
                key={grade}
                type="button"
                className={`grade-option ${klGrade === grade ? 'active' : ''}`}
                style={{ 
                  borderColor: klGrade === grade ? gradeInfo[grade].color : '#E5E7EB',
                  background: klGrade === grade ? `${gradeInfo[grade].color}10` : 'white'
                }}
                onClick={() => setKlGrade(grade)}
              >
                <span className="grade-number" style={{ color: gradeInfo[grade].color }}>KL-{grade}</span>
                <span className="grade-label">{gradeInfo[grade].label}</span>
              </button>
            ))}
          </div>
          <p className="grade-description">{gradeInfo[klGrade].description}</p>
        </div>

        <div className="form-group">
          <label>Number of Images to Generate</label>
          <div className="count-selector">
            <input
              type="range"
              min="1"
              max="100"
              value={count}
              onChange={(e) => handleCountChange(parseInt(e.target.value))}
              className="count-slider"
            />
            <div className="count-value">
              <span className="count-number">{count}</span>
              <span className="count-unit">images</span>
            </div>
          </div>
          <div className="count-presets">
            {[1, 5, 10, 25, 50, 100].map((preset) => (
              <button
                key={preset}
                type="button"
                className={`preset-btn ${count === preset ? 'active' : ''}`}
                onClick={() => handleCountChange(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="info-box">
          <div className="info-icon">⏱️</div>
          <div className="info-content">
            <strong>Estimated Time: ~{estimatedTime} seconds</strong>
            <p>Generation speed depends on server load and image resolution</p>
          </div>
        </div>

        <button type="submit" className="generate-btn" disabled={isGenerating}>
          {isGenerating ? (
            <>
              <span className="spinner-small"></span>
              Generating...
            </>
          ) : (
            <>🎨 Generate Synthetic Images</>
          )}
        </button>
      </form>
    </div>
  );
};
