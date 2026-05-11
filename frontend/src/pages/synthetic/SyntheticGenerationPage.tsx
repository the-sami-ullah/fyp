export {};

import React, { useState, useEffect } from 'react';
import { SyntheticGallery } from '../../components/synthetic/SyntheticGallery/SyntheticGallery';
import { QualityMetrics } from '../../components/synthetic/QualityMetrics/QualityMetrics';
import { GenerationControls } from '../../components/synthetic/GenerationControls/GenerationControls';
import { RealVsSynthetic } from '../../components/synthetic/RealVsSynthetic';
import { syntheticApi, SyntheticImage } from '../../api/syntheticApi';
import toast from 'react-hot-toast';
import './SyntheticGenerationPage.css';

// Define the KL Grade type
type KLGrade = 0 | 1 | 2 | 3 | 4;

export const SyntheticGenerationPage: React.FC = () => {
  const [images, setImages] = useState<SyntheticImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'gallery' | 'generate' | 'compare'>('gallery');
  const [selectedGrade, setSelectedGrade] = useState<KLGrade | undefined>(undefined);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    loadGallery();
  }, [selectedGrade]);

  const loadGallery = async () => {
    setIsLoading(true);
    try {
      // Mocking the gallery data instead of calling the API since the backend feature is coming soon
      // const data = await syntheticApi.getGallery(selectedGrade);
      // setImages(data);
      
      // Provide some mock images for display
      const mockImages: SyntheticImage[] = [
        { id: '1', url: 'https://via.placeholder.com/512x512?text=Synthetic+KL-0', klGrade: 0, createdAt: new Date().toISOString(), fidScore: 42.1, ssimScore: 0.85, isVerified: true },
        { id: '2', url: 'https://via.placeholder.com/512x512?text=Synthetic+KL-1', klGrade: 1, createdAt: new Date().toISOString(), fidScore: 41.5, ssimScore: 0.86, isVerified: true },
        { id: '3', url: 'https://via.placeholder.com/512x512?text=Synthetic+KL-2', klGrade: 2, createdAt: new Date().toISOString(), fidScore: 39.8, ssimScore: 0.88, isVerified: false },
        { id: '4', url: 'https://via.placeholder.com/512x512?text=Synthetic+KL-3', klGrade: 3, createdAt: new Date().toISOString(), fidScore: 38.2, ssimScore: 0.89, isVerified: true },
        { id: '5', url: 'https://via.placeholder.com/512x512?text=Synthetic+KL-4', klGrade: 4, createdAt: new Date().toISOString(), fidScore: 40.1, ssimScore: 0.87, isVerified: false },
      ];
      
      const filtered = selectedGrade !== undefined 
        ? mockImages.filter(img => img.klGrade === selectedGrade)
        : mockImages;
        
      setImages(filtered);
    } catch (error) {
      console.error('Failed to load gallery:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fix: Change parameter type to KLGrade and cast if needed
  const handleGenerate = async (klGrade: number, count: number) => {
    toast('Synthetic generation feature will be coming soon!', { icon: '🚧' });
    /*
    setIsGenerating(true);
    try {
      // Cast the number to KLGrade type (assuming it's already validated in UI)
      const result = await syntheticApi.generateImages({ 
        klGrade: klGrade as KLGrade, 
        count 
      });
      if (result.images) {
        setImages(prev => [...result.images!, ...prev]);
        setActiveTab('gallery');
      }
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
    */
  };

  return (
    <div className="synthetic-page">
      <div className="page-header">
        <div>
          <h1>Synthetic Image Generation</h1>
          <p>Generate and explore AI-created knee X-rays using GAN technology</p>
        </div>
        <div className="header-stats">
          <div className="stat-badge">
            <span className="stat-label">Total Images</span>
            <span className="stat-value">{images.length.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Quality Metrics Dashboard */}
      <QualityMetrics />

      {/* Tabs */}
      <div className="synthetic-tabs">
        <button 
          className={`tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveTab('gallery')}
        >
          🖼️ Gallery
        </button>
        <button 
          className={`tab-btn ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          🎨 Generate New
        </button>
        <button 
          className={`tab-btn ${activeTab === 'compare' ? 'active' : ''}`}
          onClick={() => setActiveTab('compare')}
        >
          🔬 Real vs Synthetic
        </button>
      </div>

      {/* Filter Bar (for Gallery) */}
      {activeTab === 'gallery' && (
        <div className="filter-bar">
          <span className="filter-label">Filter by KL Grade:</span>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedGrade === undefined ? 'active' : ''}`}
              onClick={() => setSelectedGrade(undefined)}
            >
              All
            </button>
            {([0, 1, 2, 3, 4] as KLGrade[]).map(grade => (
              <button 
                key={grade}
                className={`filter-btn ${selectedGrade === grade ? 'active' : ''}`}
                onClick={() => setSelectedGrade(grade)}
              >
                KL-{grade}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'gallery' && (
          <SyntheticGallery 
            images={images} 
            isLoading={isLoading} 
            onRefresh={loadGallery}
          />
        )}
        
        {activeTab === 'generate' && (
          <GenerationControls 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        )}
        
        {activeTab === 'compare' && (
          <RealVsSynthetic />
        )}
      </div>
    </div>
  );
};