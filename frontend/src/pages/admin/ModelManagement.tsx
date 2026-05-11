export {};

import React, { useState, useEffect } from 'react';
import { adminApi, ModelInfo } from '../../api/adminApi';
import { ModelCard } from '../../components/admin/ModelManagement/ModelCard';
// import './ModelManagement.css';

export const ModelManagement: React.FC = () => {
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadModels();
  }, []);

  const loadModels = async () => {
    setIsLoading(true);
    try {
      const data = await adminApi.getModels();
      setModels(data);
    } catch (error) {
      console.error('Failed to load models:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (modelId: string, status: ModelInfo['status']) => {
    try {
      await adminApi.updateModelStatus(modelId, status);
      loadModels();
    } catch (error) {
      console.error('Failed to update model status:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="model-loading">
        <div className="spinner"></div>
        <p>Loading models...</p>
      </div>
    );
  }

  return (
    <div className="model-management">
      <div className="page-header">
        <h1>Model Management</h1>
        <p>Manage AI models and their deployment status</p>
      </div>

      <div className="models-grid">
        {models.map((model) => (
          <ModelCard key={model.id} model={model} onUpdateStatus={handleUpdateStatus} />
        ))}
      </div>

      <div className="add-model-section">
        <button className="add-model-btn">+ Train New Model</button>
      </div>
    </div>
  );
};