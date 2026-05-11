export {};

import React, { useState } from 'react';
import { ImageMetadata } from '../../../api/imageApi';
import './MetadataForm.css';

interface MetadataFormProps {
  onSubmit: (metadata: ImageMetadata) => void;
  onBack: () => void;
}

export const MetadataForm: React.FC<MetadataFormProps> = ({ onSubmit, onBack }) => {
  const [metadata, setMetadata] = useState<ImageMetadata>({
    kneeSide: 'Right',
    painLevel: 5,
    imagingDate: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(metadata);
  };

  return (
    <form className="metadata-form" onSubmit={handleSubmit}>
      <h3>X-ray Information</h3>
      
      <div className="form-group">
        <label>Affected Knee *</label>
        <div className="knee-selector">
          <button
            type="button"
            className={`knee-btn ${metadata.kneeSide === 'Left' ? 'active' : ''}`}
            onClick={() => setMetadata({ ...metadata, kneeSide: 'Left' })}
          >
            🦵 Left Knee
          </button>
          <button
            type="button"
            className={`knee-btn ${metadata.kneeSide === 'Right' ? 'active' : ''}`}
            onClick={() => setMetadata({ ...metadata, kneeSide: 'Right' })}
          >
            🦵 Right Knee
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Current Pain Level (1-10) *</label>
        <div className="pain-slider-container">
          <input
            type="range"
            min="1"
            max="10"
            value={metadata.painLevel}
            onChange={(e) => setMetadata({ ...metadata, painLevel: parseInt(e.target.value) })}
            className="pain-slider"
          />
          <div className="pain-labels">
            <span>😊 No Pain</span>
            <span className="pain-value">{metadata.painLevel}</span>
            <span>😫 Severe Pain</span>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>Date of X-ray *</label>
        <input
          type="date"
          value={metadata.imagingDate}
          onChange={(e) => setMetadata({ ...metadata, imagingDate: e.target.value })}
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label>Additional Notes (Optional)</label>
        <textarea
          value={metadata.notes}
          onChange={(e) => setMetadata({ ...metadata, notes: e.target.value })}
          className="form-textarea"
          placeholder="Any additional information about the patient or symptoms..."
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <button type="submit" className="btn-primary">
          Analyze X-ray →
        </button>
      </div>
    </form>
  );
};