export {};

import React, { useState } from 'react';
import './HeatmapOverlay.css';

interface HeatmapOverlayProps {
  imageUrl: string;
  grade: number;
}

export const HeatmapOverlay: React.FC<HeatmapOverlayProps> = ({ imageUrl, grade }) => {
  const [opacity, setOpacity] = useState(0.7);
  const [showHeatmap, setShowHeatmap] = useState(true);

  // Generate dynamic hotspots based on KL grade
  const getHotspots = () => {
    if (grade === 0) return [];
    
    const spots = [];
    // Medial compartment narrowing (common)
    if (grade >= 1) spots.push({ top: '55%', left: '35%', type: 'mild', size: '40px' });
    // Lateral compartment
    if (grade >= 2) spots.push({ top: '50%', left: '65%', type: 'moderate', size: '50px' });
    // Osteophytes
    if (grade >= 3) spots.push({ top: '40%', left: '25%', type: 'severe', size: '60px' });
    if (grade >= 4) spots.push({ top: '70%', left: '50%', type: 'severe', size: '80px' });
    
    return spots;
  };

  const hotspots = getHotspots();

  return (
    <div className="heatmap-overlay" style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid #EDF2F7', height: '100%' }}>
      <div className="heatmap-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h4 style={{ margin: 0, fontSize: '18px', color: '#1A1F36' }}>AI Heatmap Analysis</h4>
        <div className="heatmap-controls" style={{ display: 'flex', gap: '15px', alignItems: 'center', fontSize: '14px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              style={{ cursor: 'pointer' }}
            />
            Show Heatmap
          </label>
          {showHeatmap && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              Opacity:
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                style={{ cursor: 'pointer' }}
              />
            </label>
          )}
        </div>
      </div>
      <div className="heatmap-container" style={{ position: 'relative', width: '100%', height: '400px', backgroundColor: '#1A1F36', borderRadius: '12px', overflow: 'hidden', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
        <img 
          src={imageUrl ? (imageUrl.startsWith('http') || imageUrl.startsWith('data:') ? imageUrl : (imageUrl.startsWith('/uploads/') ? `http://127.0.0.1:8000${imageUrl}` : `http://127.0.0.1:8000/${imageUrl}`)) : 'https://via.placeholder.com/512x512?text=X-ray+Image'} 
          alt="X-ray" 
          className="xray-image" 
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
        {showHeatmap && (
          <div className="heatmap-layer" style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            opacity, transition: 'opacity 0.3s ease', pointerEvents: 'none' 
          }}>
            {hotspots.length > 0 ? (
              <div className="heatmap-gradient" style={{ width: '100%', height: '100%', position: 'relative' }}>
                {hotspots.map((spot, i) => (
                  <div key={i} className={`hotspot hotspot-${spot.type}`} style={{ 
                    position: 'absolute', 
                    top: spot.top, 
                    left: spot.left, 
                    width: spot.size,
                    height: spot.size,
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '50%',
                    background: spot.type === 'severe' ? 'radial-gradient(circle, rgba(255,0,0,0.8) 0%, rgba(255,0,0,0) 70%)' :
                                spot.type === 'moderate' ? 'radial-gradient(circle, rgba(255,165,0,0.8) 0%, rgba(255,165,0,0) 70%)' :
                                'radial-gradient(circle, rgba(255,255,0,0.6) 0%, rgba(255,255,0,0) 70%)',
                    filter: 'blur(10px)',
                    mixBlendMode: 'multiply'
                  }} />
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#10B981', fontWeight: 'bold', background: 'rgba(16, 185, 129, 0.1)' }}>
                No significant OA detected
              </div>
            )}
          </div>
        )}
      </div>
      <div className="heatmap-legend" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px', fontSize: '13px' }}>
        <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="legend-color severe" style={{ width: '16px', height: '16px', borderRadius: '4px', background: 'red' }}></span>
          Severe OA
        </div>
        <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="legend-color moderate" style={{ width: '16px', height: '16px', borderRadius: '4px', background: 'orange' }}></span>
          Moderate OA
        </div>
        <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="legend-color mild" style={{ width: '16px', height: '16px', borderRadius: '4px', background: 'yellow' }}></span>
          Mild OA
        </div>
      </div>
    </div>
  );
};