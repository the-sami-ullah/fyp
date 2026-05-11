export {};

import React from 'react';
import { ModelInfo } from '../../../api/adminApi';
// import './ModelCard.css';

interface ModelCardProps {
  model: ModelInfo;
  onUpdateStatus: (modelId: string, status: ModelInfo['status']) => void;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, onUpdateStatus }) => {
  const getStatusColorClass = (status: string) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'training': return 'status-training';
      case 'deprecated': return 'status-deprecated';
      case 'failed': return 'status-failed';
      default: return 'status-default';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'GAN': return '🎨';
      case 'CNN': return '🧠';
      case 'Ensemble': return '🎯';
      default: return '🤖';
    }
  };

  const getStatusDisplayClass = (status: string) => {
    switch (status) {
      case 'active': return 'model-status status-active';
      case 'training': return 'model-status status-training';
      case 'deprecated': return 'model-status status-deprecated';
      case 'failed': return 'model-status status-failed';
      default: return 'model-status status-default';
    }
  };

  return (
    <div className="model-card">
      <div className="model-header">
        <div className="model-icon" aria-hidden="true">{getTypeIcon(model.type)}</div>
        <div className="model-info">
          <h4>{model.name}</h4>
          <span className="model-version">{model.version}</span>
        </div>
        <div className={getStatusDisplayClass(model.status)}>
          {model.status}
        </div>
      </div>

      <div className="model-metrics">
        {model.accuracy > 0 && (
          <div className="metric">
            <span>Accuracy</span>
            <strong>{model.accuracy}%</strong>
          </div>
        )}
        {model.fidScore && (
          <div className="metric">
            <span>FID Score</span>
            <strong>{model.fidScore}</strong>
          </div>
        )}
        {model.ssimScore && (
          <div className="metric">
            <span>SSIM Score</span>
            <strong>{model.ssimScore}</strong>
          </div>
        )}
      </div>

      <div className="model-footer">
        <div className="model-meta">
          <span>Trained: {new Date(model.createdAt).toLocaleDateString()}</span>
          <span>By: {model.trainedBy}</span>
        </div>
        <select
          value={model.status}
          onChange={(e) => onUpdateStatus(model.id, e.target.value as ModelInfo['status'])}
          className={`status-select ${getStatusColorClass(model.status)}`}
          aria-label={`Change status for model ${model.name}`}
          title={`Change status for ${model.name}`}
        >
          <option value="active">Active</option>
          <option value="training">Training</option>
          <option value="deprecated">Deprecated</option>
          <option value="failed">Failed</option>
        </select>
      </div>
    </div>
  );
};