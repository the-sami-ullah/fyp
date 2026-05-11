import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/common/Card/Card';
import { useAuth } from '../../contexts/AuthContext';

// Define proper types for experiment metrics
interface ExperimentMetrics {
  fid?: number;
  ssim?: number;
  accuracy?: number;
}

interface Experiment {
  id: number;
  name: string;
  date: string;
  metrics: ExperimentMetrics;
  status: string;
}

export const ResearcherDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gan');
  
  // Modal states
  const [showExperimentModal, setShowExperimentModal] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showTrackerModal, setShowTrackerModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showRetrainModal, setShowRetrainModal] = useState(false);
  const [showAllExperiments, setShowAllExperiments] = useState(false);
  const [generationCount, setGenerationCount] = useState(100);
  const [generationStatus, setGenerationStatus] = useState('');
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportStatus, setExportStatus] = useState('');
  const [retrainEpochs, setRetrainEpochs] = useState(50);
  const [retrainStatus, setRetrainStatus] = useState('');
  const [experimentName, setExperimentName] = useState('');
  const [experimentType, setExperimentType] = useState('gan');
  const [experimentStatus, setExperimentStatus] = useState('');

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const metrics = [
    { label: 'Synthetic Images', value: '5,234', change: '+1,234', icon: '🎨', color: '#8B5CF6', trend: 'up' },
    { label: 'FID Score', value: '42.3', change: '-5.2', icon: '📊', color: '#10B981', trend: 'down' },
    { label: 'SSIM Score', value: '0.86', change: '+0.04', icon: '📈', color: '#3B82F6', trend: 'up' },
    { label: 'Model Accuracy', value: '92%', change: '+3%', icon: '🎯', color: '#F59E0B', trend: 'up' },
  ];

  const models = [
    { id: 'gan', name: 'StyleGAN2-ADA', fid: 42.3, ssim: 0.86, accuracy: null, precision: null, recall: null, status: 'trained', progress: 100 },
    { id: 'cnn', name: 'ResNet-50', fid: null, ssim: null, accuracy: 89, precision: 87, recall: 86, status: 'active', progress: 100 },
    { id: 'ensemble', name: 'Ensemble Model', fid: 38.5, ssim: 0.89, accuracy: 92, precision: 90, recall: 89, status: 'testing', progress: 75 },
    { id: 'new', name: 'Vision Transformer', fid: null, ssim: null, accuracy: null, precision: null, recall: null, status: 'training', progress: 45 },
  ];

  const [recentExperiments, setRecentExperiments] = useState<Experiment[]>([
    { id: 1, name: 'StyleGAN2-ADA v2', date: '2024-03-20', metrics: { fid: 42.3, ssim: 0.86 }, status: 'completed' },
    { id: 2, name: 'ResNet-50 Fine-tune', date: '2024-03-18', metrics: { accuracy: 89 }, status: 'completed' },
    { id: 3, name: 'ViT Base Model', date: '2024-03-15', metrics: { accuracy: 87 }, status: 'completed' },
    { id: 4, name: 'Ensemble v2', date: '2024-03-12', metrics: { fid: 41.2, accuracy: 91 }, status: 'completed' },
    { id: 5, name: 'StyleGAN2-ADA v3', date: '2024-03-10', metrics: { fid: 40.1, ssim: 0.88 }, status: 'completed' },
  ]);

  // Handler functions
  const handleNewExperiment = () => {
    setShowExperimentModal(true);
  };

  const handleCreateExperiment = () => {
    if (!experimentName.trim()) {
      setExperimentStatus('⚠️ Please enter an experiment name');
      return;
    }
    setExperimentStatus('Creating experiment...');
    setTimeout(() => {
      const newExperiment: Experiment = {
        id: recentExperiments.length + 1,
        name: experimentName,
        date: new Date().toISOString().slice(0, 10),
        metrics: experimentType === 'gan' ? { fid: 0, ssim: 0 } : { accuracy: 0 },
        status: 'pending'
      };
      setRecentExperiments([newExperiment, ...recentExperiments]);
      setExperimentStatus('✅ Experiment created successfully!');
      setTimeout(() => {
        setShowExperimentModal(false);
        setExperimentStatus('');
        setExperimentName('');
      }, 2000);
    }, 1000);
  };

  const handleGenerateSynthetic = () => {
    setShowGenerateModal(true);
  };

  const handleConfirmGeneration = () => {
    setGenerationStatus(`Generating ${generationCount} synthetic images...`);
    setTimeout(() => {
      setGenerationStatus(`✅ Successfully generated ${generationCount} synthetic images! FID Score: ${(Math.random() * 20 + 35).toFixed(1)}`);
      setTimeout(() => {
        setShowGenerateModal(false);
        setGenerationStatus('');
      }, 2000);
    }, 2000);
  };

  const handleViewTracker = () => {
    setShowTrackerModal(true);
  };

  const handleExportDataset = () => {
    setShowExportModal(true);
  };

  const handleConfirmExport = () => {
    setExportStatus(`Exporting dataset as ${exportFormat.toUpperCase()}...`);
    setTimeout(() => {
      const dataStr = JSON.stringify(recentExperiments, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const exportFileDefaultName = `OsteoX_Dataset_Export_${new Date().toISOString().slice(0, 10)}.${exportFormat}`;
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      setExportStatus(`✅ Dataset exported successfully as ${exportFormat.toUpperCase()}!`);
      setTimeout(() => {
        setShowExportModal(false);
        setExportStatus('');
      }, 2000);
    }, 1500);
  };

  const handleRetrainModel = () => {
    setShowRetrainModal(true);
  };

  const handleConfirmRetrain = () => {
    setRetrainStatus(`Retraining model for ${retrainEpochs} epochs...`);
    setTimeout(() => {
      setRetrainStatus(`✅ Model retrained successfully! New accuracy: ${(Math.random() * 10 + 88).toFixed(1)}%`);
      setTimeout(() => {
        setShowRetrainModal(false);
        setRetrainStatus('');
      }, 2000);
    }, 3000);
  };

  const handleViewAllExperiments = () => {
    setShowAllExperiments(true);
  };

  const currentModel = models.find(m => m.id === selectedModel);

  // Modal Styles
  const modalStyles: Record<string, React.CSSProperties> = {
    overlay: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    modal: {
      background: 'white',
      borderRadius: '24px',
      padding: '32px',
      maxWidth: '500px',
      width: '90%',
      maxHeight: '80vh',
      overflowY: 'auto' as const,
    },
    modalTitle: {
      fontSize: '24px',
      fontWeight: 700,
      marginBottom: '20px',
      color: '#1A1F36',
    },
    modalInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      marginBottom: '16px',
      fontSize: '14px',
      fontFamily: 'inherit',
    },
    modalSelect: {
      width: '100%',
      padding: '12px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      marginBottom: '16px',
      fontSize: '14px',
    },
    modalRange: {
      width: '100%',
      marginBottom: '16px',
    },
    modalButton: {
      padding: '12px 24px',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: 600,
      cursor: 'pointer',
      border: 'none',
      marginRight: '12px',
    },
    modalButtonPrimary: {
      background: '#1A56DB',
      color: 'white',
    },
    modalButtonSecondary: {
      background: '#EDF2F7',
      color: '#4A5568',
    },
    statusMessage: {
      marginTop: '16px',
      padding: '12px',
      borderRadius: '8px',
      fontSize: '13px',
      textAlign: 'center' as const,
    },
  };

  // Professional design system
  const styles: Record<string, React.CSSProperties> = {
    dashboard: {
      minHeight: '100vh',
      background: '#F8FAFE',
      padding: '24px 32px 60px',
      boxSizing: 'border-box',
      overflowX: 'hidden',
      width: '100%',
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box',
    },
    welcomeSection: {
      background: 'linear-gradient(135deg, #1A1F36 0%, #8B5CF6 100%)',
      borderRadius: '24px',
      padding: isMobile ? '28px 24px' : '32px 40px',
      marginBottom: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap' as const,
      gap: '24px',
    },
    welcomeContent: {
      flex: 1,
    },
    greetingBadge: {
      display: 'inline-block',
      padding: '4px 12px',
      background: 'rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
      color: 'rgba(255, 255, 255, 0.9)',
      marginBottom: '16px',
    },
    welcomeTitle: {
      fontSize: isMobile ? '28px' : '32px',
      fontWeight: 700,
      color: 'white',
      marginBottom: '8px',
      letterSpacing: '-0.02em',
    },
    welcomeSubtitle: {
      fontSize: '15px',
      color: 'rgba(255, 255, 255, 0.7)',
    },
    newExperimentBtn: {
      padding: '12px 28px',
      background: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '24px',
      marginBottom: '32px',
    },
    metricCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
    },
    metricHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
    },
    metricIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
    },
    metricChange: {
      fontSize: '13px',
      fontWeight: 600,
      padding: '4px 10px',
      borderRadius: '20px',
    },
    metricValue: {
      fontSize: '32px',
      fontWeight: 700,
      color: '#1A1F36',
      marginBottom: '8px',
    },
    metricLabel: {
      fontSize: '14px',
      color: '#6B7280',
    },
    modelTabs: {
      display: 'flex',
      gap: '12px',
      marginBottom: '28px',
      overflowX: 'auto' as const,
      paddingBottom: '8px',
    },
    modelTab: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 20px',
      background: '#FFFFFF',
      border: '1px solid #EDF2F7',
      borderRadius: '16px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap' as const,
    },
    modelIcon: {
      fontSize: '20px',
    },
    modelName: {
      fontSize: '14px',
      fontWeight: 500,
    },
    modelStatus: {
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '10px',
      fontWeight: 500,
    },
    modelDetails: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '28px',
      marginBottom: '32px',
    },
    performanceCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap' as const,
      gap: '12px',
    },
    cardTitleSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    cardIcon: {
      fontSize: '22px',
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: 600,
      color: '#1A1F36',
      margin: 0,
    },
    performanceGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: '20px',
      marginBottom: '24px',
    },
    perfItem: {
      padding: '16px',
      background: '#F8FAFE',
      borderRadius: '16px',
      textAlign: 'center' as const,
    },
    perfLabel: {
      fontSize: '12px',
      color: '#6B7280',
      display: 'block',
      marginBottom: '8px',
    },
    perfValue: {
      fontSize: '24px',
      fontWeight: 700,
      color: '#1A1F36',
      display: 'block',
      marginBottom: '4px',
    },
    perfTarget: {
      fontSize: '10px',
      color: '#9CA3AF',
    },
    trainingProgress: {
      marginTop: '16px',
    },
    progressHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '13px',
      marginBottom: '8px',
    },
    progressBarBg: {
      height: '8px',
      background: '#EDF2F7',
      borderRadius: '4px',
      overflow: 'hidden',
    },
    progressBarFill: {
      height: '100%',
      borderRadius: '4px',
      transition: 'width 0.3s',
    },
    researchActionsCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
    },
    researchActions: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
    },
    researchAction: {
      padding: '14px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      border: 'none',
      transition: 'all 0.2s',
    },
    experimentsCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
    },
    viewAllBtn: {
      background: 'none',
      border: 'none',
      color: '#1A56DB',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    experimentsList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '16px',
    },
    experimentItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      background: '#F8FAFE',
      borderRadius: '16px',
      flexWrap: 'wrap' as const,
      gap: '12px',
    },
    expInfo: {
      flex: 1,
    },
    expName: {
      fontSize: '15px',
      fontWeight: 600,
      color: '#1A1F36',
    },
    expDate: {
      fontSize: '11px',
      color: '#6B7280',
      marginTop: '4px',
    },
    expMetrics: {
      display: 'flex',
      gap: '12px',
    },
    expMetric: {
      fontSize: '12px',
      fontWeight: 500,
      padding: '4px 8px',
      background: '#FFFFFF',
      borderRadius: '8px',
    },
    expStatus: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: 500,
    },
  };

  return (
    <div style={styles.dashboard}>
      <div style={styles.container}>
        {/* Welcome Section */}
        <div style={styles.welcomeSection}>
          <div style={styles.welcomeContent}>
            <span style={styles.greetingBadge}>Research Dashboard</span>
            <h1 style={styles.welcomeTitle}>
              Welcome, {user?.name?.split(' ')[0] || 'Researcher'} 🔬
            </h1>
            <p style={styles.welcomeSubtitle}>Synthetic data generation & model training platform</p>
          </div>
          <button style={styles.newExperimentBtn} onClick={handleNewExperiment}>
            + New Experiment
          </button>
        </div>

        {/* Metrics Grid */}
        <div style={styles.metricsGrid}>
          {metrics.map((metric, index) => (
            <div key={index} style={styles.metricCard}>
              <div style={styles.metricHeader}>
                <div style={{ ...styles.metricIcon, background: `${metric.color}15`, color: metric.color }}>
                  {metric.icon}
                </div>
                <span style={{
                  ...styles.metricChange,
                  ...(metric.trend === 'up' ? { background: '#E6F7E6', color: '#10B981' } : { background: '#FFE0E0', color: '#EF4444' })
                }}>
                  {metric.change}
                </span>
              </div>
              <div style={styles.metricValue}>{metric.value}</div>
              <div style={styles.metricLabel}>{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Model Selector Tabs */}
        <div style={styles.modelTabs}>
          {models.map((model) => (
            <button
              key={model.id}
              style={{
                ...styles.modelTab,
                ...(selectedModel === model.id ? { borderColor: '#8B5CF6', background: '#F3E8FF' } : {})
              }}
              onClick={() => setSelectedModel(model.id)}
            >
              <span style={styles.modelIcon}>
                {model.id === 'gan' && '🎨'}
                {model.id === 'cnn' && '🧠'}
                {model.id === 'ensemble' && '🎯'}
                {model.id === 'new' && '✨'}
              </span>
              <span style={styles.modelName}>{model.name}</span>
              <span style={{
                ...styles.modelStatus,
                ...(model.status === 'trained' ? { background: '#E6F7E6', color: '#10B981' } :
                   model.status === 'active' ? { background: '#E6F0FF', color: '#1A56DB' } :
                   model.status === 'testing' ? { background: '#FFF3E0', color: '#F59E0B' } :
                   { background: '#FFE0E0', color: '#EF4444' })
              }}>
                {model.status}
              </span>
            </button>
          ))}
        </div>

        {/* Model Details */}
        <div style={styles.modelDetails}>
          {/* Performance Metrics */}
          <div style={styles.performanceCard}>
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>📊</span>
                <h3 style={styles.cardTitle}>Model Performance</h3>
              </div>
            </div>
            <div style={styles.performanceGrid}>
              {currentModel?.fid && (
                <div style={styles.perfItem}>
                  <span style={styles.perfLabel}>FID Score</span>
                  <span style={styles.perfValue}>{currentModel.fid}</span>
                  <span style={styles.perfTarget}>Target: &lt;50</span>
                </div>
              )}
              {currentModel?.ssim && (
                <div style={styles.perfItem}>
                  <span style={styles.perfLabel}>SSIM Score</span>
                  <span style={styles.perfValue}>{currentModel.ssim}</span>
                  <span style={styles.perfTarget}>Target: &gt;0.8</span>
                </div>
              )}
              {currentModel?.accuracy && (
                <div style={styles.perfItem}>
                  <span style={styles.perfLabel}>Accuracy</span>
                  <span style={styles.perfValue}>{currentModel.accuracy}%</span>
                  <span style={styles.perfTarget}>Target: &gt;85%</span>
                </div>
              )}
              {currentModel?.precision && (
                <div style={styles.perfItem}>
                  <span style={styles.perfLabel}>Precision</span>
                  <span style={styles.perfValue}>{currentModel.precision}%</span>
                </div>
              )}
              {currentModel?.recall && (
                <div style={styles.perfItem}>
                  <span style={styles.perfLabel}>Recall</span>
                  <span style={styles.perfValue}>{currentModel.recall}%</span>
                </div>
              )}
            </div>
            <div style={styles.trainingProgress}>
              <div style={styles.progressHeader}>
                <span>Training Progress</span>
                <span>{currentModel?.progress}%</span>
              </div>
              <div style={styles.progressBarBg}>
                <div style={{ ...styles.progressBarFill, width: `${currentModel?.progress}%`, background: '#8B5CF6' }}></div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={styles.researchActionsCard}>
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>⚡</span>
                <h3 style={styles.cardTitle}>Research Actions</h3>
              </div>
            </div>
            <div style={styles.researchActions}>
              <button
                style={{ ...styles.researchAction, background: '#8B5CF6', color: 'white' }}
                onClick={handleGenerateSynthetic}
              >
                <span>🎨</span> Generate Synthetic Images
              </button>
              <button
                style={{ ...styles.researchAction, background: '#1A56DB', color: 'white' }}
                onClick={handleViewTracker}
              >
                <span>📊</span> View Experiment Tracker
              </button>
              <button
                style={{ ...styles.researchAction, background: 'transparent', border: '1px solid #EDF2F7', color: '#1A1F36' }}
                onClick={handleExportDataset}
              >
                <span>📥</span> Export Dataset
              </button>
              <button
                style={{ ...styles.researchAction, background: '#F8FAFE', border: '1px solid #EDF2F7', color: '#F59E0B' }}
                onClick={handleRetrainModel}
              >
                <span>🔄</span> Retrain Model
              </button>
            </div>
          </div>
        </div>

        {/* Recent Experiments */}
        <div style={styles.experimentsCard}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitleSection}>
              <span style={styles.cardIcon}>📋</span>
              <h3 style={styles.cardTitle}>Recent Experiments</h3>
            </div>
            <button style={styles.viewAllBtn} onClick={handleViewAllExperiments}>View All →</button>
          </div>
          <div style={styles.experimentsList}>
            {recentExperiments.slice(0, 3).map((exp) => (
              <div key={exp.id} style={styles.experimentItem}>
                <div style={styles.expInfo}>
                  <div style={styles.expName}>{exp.name}</div>
                  <div style={styles.expDate}>{exp.date}</div>
                </div>
                <div style={styles.expMetrics}>
                  {exp.metrics.fid && <span style={styles.expMetric}>FID: {exp.metrics.fid}</span>}
                  {exp.metrics.ssim && <span style={styles.expMetric}>SSIM: {exp.metrics.ssim}</span>}
                  {exp.metrics.accuracy && <span style={styles.expMetric}>Acc: {exp.metrics.accuracy}%</span>}
                </div>
                <span style={{ ...styles.expStatus, background: '#E6F7E6', color: '#10B981' }}>{exp.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Experiment Modal */}
      {showExperimentModal && (
        <div style={modalStyles.overlay} onClick={() => setShowExperimentModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Create New Experiment</h3>
            <input
              type="text"
              style={modalStyles.modalInput}
              placeholder="Experiment Name"
              value={experimentName}
              onChange={(e) => setExperimentName(e.target.value)}
              aria-label="Experiment name"
            />
            <select
              style={modalStyles.modalSelect}
              value={experimentType}
              onChange={(e) => setExperimentType(e.target.value)}
              aria-label="Experiment type"
              title="Select experiment type"
            >
              <option value="gan">GAN Model Training</option>
              <option value="cnn">CNN Classification</option>
              <option value="ensemble">Ensemble Model</option>
              <option value="vit">Vision Transformer</option>
            </select>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleCreateExperiment}>
                Create Experiment
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowExperimentModal(false)}>
                Cancel
              </button>
            </div>
            {experimentStatus && <div style={modalStyles.statusMessage}>{experimentStatus}</div>}
          </div>
        </div>
      )}

      {/* Generate Synthetic Images Modal */}
      {showGenerateModal && (
        <div style={modalStyles.overlay} onClick={() => setShowGenerateModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Generate Synthetic Images</h3>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Number of Images:</label>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              style={modalStyles.modalRange}
              value={generationCount}
              onChange={(e) => setGenerationCount(parseInt(e.target.value))}
              aria-label="Number of images to generate"
            />
            <div style={{ textAlign: 'center', marginBottom: '16px', fontWeight: 600 }}>{generationCount} images</div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Model:</label>
            <select 
              style={modalStyles.modalSelect}
              aria-label="Select generation model"
              title="Select AI model for image generation"
            >
              <option>StyleGAN2-ADA</option>
              <option>StyleGAN3</option>
              <option>ProGAN</option>
            </select>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleConfirmGeneration}>
                Generate
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowGenerateModal(false)}>
                Cancel
              </button>
            </div>
            {generationStatus && <div style={modalStyles.statusMessage}>{generationStatus}</div>}
          </div>
        </div>
      )}

      {/* Experiment Tracker Modal */}
      {showTrackerModal && (
        <div style={modalStyles.overlay} onClick={() => setShowTrackerModal(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Experiment Tracker</h3>
            <div style={{ marginBottom: '20px' }}>
              <h4>All Experiments</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto' }}>
                {recentExperiments.map((exp) => (
                  <div key={exp.id} style={{ padding: '12px', background: '#F8FAFE', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{exp.name}</div>
                        <div style={{ fontSize: '12px', color: '#6B7280' }}>{exp.date}</div>
                      </div>
                      <div>
                        {exp.metrics.fid && <span style={{ fontSize: '12px', marginRight: '8px' }}>FID: {exp.metrics.fid}</span>}
                        {exp.metrics.accuracy && <span style={{ fontSize: '12px' }}>Acc: {exp.metrics.accuracy}%</span>}
                      </div>
                      <span style={{ padding: '2px 8px', borderRadius: '12px', fontSize: '10px', background: '#E6F7E6', color: '#10B981' }}>{exp.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowTrackerModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Export Dataset Modal */}
      {showExportModal && (
        <div style={modalStyles.overlay} onClick={() => setShowExportModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Export Dataset</h3>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Export Format:</label>
            <select
              style={modalStyles.modalSelect}
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              aria-label="Export format selection"
              title="Select export file format"
            >
              <option value="csv">CSV</option>
              <option value="json">JSON</option>
              <option value="xml">XML</option>
            </select>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Data Range:</label>
            <select 
              style={modalStyles.modalSelect}
              aria-label="Data range selection"
              title="Select data range for export"
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>All data</option>
            </select>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleConfirmExport}>
                Export
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowExportModal(false)}>
                Cancel
              </button>
            </div>
            {exportStatus && <div style={modalStyles.statusMessage}>{exportStatus}</div>}
          </div>
        </div>
      )}

      {/* Retrain Model Modal */}
      {showRetrainModal && (
        <div style={modalStyles.overlay} onClick={() => setShowRetrainModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Retrain Model</h3>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Number of Epochs:</label>
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              style={modalStyles.modalRange}
              value={retrainEpochs}
              onChange={(e) => setRetrainEpochs(parseInt(e.target.value))}
              aria-label="Number of training epochs"
            />
            <div style={{ textAlign: 'center', marginBottom: '16px', fontWeight: 600 }}>{retrainEpochs} epochs</div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Learning Rate:</label>
            <select 
              style={modalStyles.modalSelect}
              aria-label="Learning rate selection"
              title="Select learning rate for training"
            >
              <option>0.001</option>
              <option>0.0001</option>
              <option>0.00001</option>
            </select>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleConfirmRetrain}>
                Start Retraining
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowRetrainModal(false)}>
                Cancel
              </button>
            </div>
            {retrainStatus && <div style={modalStyles.statusMessage}>{retrainStatus}</div>}
          </div>
        </div>
      )}

      {/* View All Experiments Modal */}
      {showAllExperiments && (
        <div style={modalStyles.overlay} onClick={() => setShowAllExperiments(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>All Experiments</h3>
            <div style={{ marginBottom: '20px', maxHeight: '500px', overflowY: 'auto' }}>
              {recentExperiments.map((exp) => (
                <div key={exp.id} style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '16px' }}>{exp.name}</div>
                      <div style={{ fontSize: '12px', color: '#6B7280' }}>{exp.date}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      {exp.metrics.fid && <span style={{ padding: '4px 8px', background: '#E6F0FF', borderRadius: '8px', fontSize: '12px' }}>FID: {exp.metrics.fid}</span>}
                      {exp.metrics.ssim && <span style={{ padding: '4px 8px', background: '#E6F0FF', borderRadius: '8px', fontSize: '12px' }}>SSIM: {exp.metrics.ssim}</span>}
                      {exp.metrics.accuracy && <span style={{ padding: '4px 8px', background: '#E6F0FF', borderRadius: '8px', fontSize: '12px' }}>Acc: {exp.metrics.accuracy}%</span>}
                    </div>
                    <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', background: '#E6F7E6', color: '#10B981' }}>{exp.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowAllExperiments(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};