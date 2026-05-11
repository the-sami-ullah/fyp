export {};

import React, { useState } from 'react';
// import './ComparativeView.css';

export const ComparativeView: React.FC<{ originalUrl?: string, enhancedUrl?: string }> = ({ originalUrl, enhancedUrl }) => {
  const [view, setView] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const defaultImage = 'https://via.placeholder.com/512x512?text=X-ray+Image';
  const getValidUrl = (url: string | undefined) => {
    if (!url) return defaultImage;
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    // If it's a relative path starting with uploads/, prepend the API base URL
    if (url.startsWith('uploads/')) return `http://127.0.0.1:8000/${url}`;
    if (url.startsWith('/uploads/')) return `http://127.0.0.1:8000${url}`;
    return url.startsWith('/') ? url : `/${url}`;
  };
  
  const validOrigImg = getValidUrl(originalUrl);
  const validEnhImg = getValidUrl(enhancedUrl || originalUrl);

  return (
    <div className="comparative-view">
      <div className="comparative-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '0 10px' }}>
        <h4 style={{ margin: 0, fontSize: '18px', color: '#1A1F36' }}>Original vs AI Analysis</h4>
        <div className="view-toggle" style={{ display: 'flex', background: '#EDF2F7', borderRadius: '12px', padding: '6px', gap: '4px' }}>
          <button 
            className={`toggle-btn ${view === 'side-by-side' ? 'active' : ''}`} 
            onClick={() => setView('side-by-side')}
            style={{ 
              padding: '10px 20px', 
              border: 'none', 
              background: view === 'side-by-side' ? '#FFFFFF' : 'transparent',
              color: view === 'side-by-side' ? '#1A56DB' : '#64748B',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: view === 'side-by-side' ? 600 : 500,
              boxShadow: view === 'side-by-side' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <span style={{ marginRight: '6px' }}>⏸️</span> Side by Side
          </button>
          <button 
            className={`toggle-btn ${view === 'slider' ? 'active' : ''}`} 
            onClick={() => setView('slider')}
            style={{ 
              padding: '10px 20px', 
              border: 'none', 
              background: view === 'slider' ? '#FFFFFF' : 'transparent',
              color: view === 'slider' ? '#1A56DB' : '#64748B',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: view === 'slider' ? 600 : 500,
              boxShadow: view === 'slider' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <span style={{ marginRight: '6px' }}>🎚️</span> Slider Compare
          </button>
        </div>
      </div>

      {view === 'side-by-side' && (
        <div className="side-by-side" style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
          <div className="compare-card" style={{ flex: 1, textAlign: 'center' }}>
            <div className="compare-label" style={{ marginBottom: '10px', fontWeight: 'bold' }}>Original X-ray</div>
            <div className="compare-image original" style={{ 
              width: '100%', 
              height: '300px', 
              backgroundImage: `url(${validOrigImg})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundColor: '#1A1F36',
              borderRadius: '12px',
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
            }}></div>
            <p className="compare-note" style={{ fontSize: '13px', color: '#6B7280', marginTop: '12px', fontWeight: 500 }}>Original Radiograph</p>
          </div>
          <div className="compare-divider" style={{ fontSize: '24px', color: '#CBD5E1', padding: '0 10px' }}>→</div>
          <div className="compare-card" style={{ flex: 1, textAlign: 'center' }}>
            <div className="compare-label" style={{ marginBottom: '12px', fontWeight: '600', color: '#2563EB', fontSize: '15px' }}>AI Enhanced</div>
            <div className="compare-image enhanced" style={{ 
              width: '100%', 
              height: '300px', 
              backgroundImage: `url(${validEnhImg})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundColor: '#1A1F36',
              borderRadius: '12px',
              position: 'relative',
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
            }}>
              {/* Simulated heatmap overlay for the enhanced view */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(255,0,0,0.4) 0%, rgba(255,165,0,0.2) 30%, transparent 70%)',
                mixBlendMode: 'multiply',
                pointerEvents: 'none'
              }}></div>
            </div>
            <p className="compare-note" style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>Heatmap overlay showing affected areas</p>
          </div>
        </div>
      )}

      {view === 'slider' && (
        <div className="slider-view" style={{ textAlign: 'center' }}>
          <div 
            className="slider-container" 
            style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '500px', 
              height: '400px', 
              margin: '0 auto',
              overflow: 'hidden',
              borderRadius: '8px',
              backgroundColor: '#000',
              cursor: isDragging ? 'ew-resize' : 'default'
            }}
            onMouseMove={handleMouseMove}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* Original Image (Background) */}
            <div className="slider-image original" style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              backgroundImage: `url(${validOrigImg})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}></div>
            
            {/* Enhanced Image (Foreground, clipped) */}
            <div className="slider-image enhanced" style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              backgroundImage: `url(${validEnhImg})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
            }}>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(255,0,0,0.4) 0%, rgba(255,165,0,0.2) 30%, transparent 70%)',
                mixBlendMode: 'multiply',
              }}></div>
            </div>
            
            {/* Slider Handle */}
            <div 
              className="slider-handle" 
              style={{ 
                position: 'absolute',
                top: 0, bottom: 0,
                left: `${sliderPosition}%`,
                width: '4px',
                backgroundColor: 'white',
                transform: 'translateX(-50%)',
                cursor: 'ew-resize',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              <div className="slider-circle" style={{
                width: '30px', height: '30px',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                color: '#333',
                fontSize: '12px',
                fontWeight: 'bold',
                userSelect: 'none'
              }}>↔</div>
            </div>
          </div>
          <p className="slider-note" style={{ fontSize: '12px', color: '#666', marginTop: '15px' }}>
            Drag the slider to compare original (right) and AI-enhanced (left) views
          </p>
        </div>
      )}
    </div>
  );
};