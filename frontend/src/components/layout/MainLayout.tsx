export {};

import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const styles: Record<string, React.CSSProperties> = {
    mainLayout: {
      display: 'flex',
      minHeight: '100vh',
      background: '#F8FAFE',
    },
    sidebarWrapper: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      bottom: 0,
      zIndex: 1000,
      transition: 'transform 0.3s ease',
      transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
    },
    sidebarOverlay: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      zIndex: 999,
      animation: 'fadeIn 0.3s ease',
    },
    mainContent: {
      flex: 1,
      marginLeft: sidebarOpen && !isMobile ? '260px' : '0',
      transition: 'margin-left 0.3s ease',
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
    },
  };

  // Add keyframe animation
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `;
  document.head.appendChild(styleSheet);

  return (
    <div style={styles.mainLayout}>
      {/* Sidebar */}
      <div style={styles.sidebarWrapper}>
        <Sidebar isCollapsed={!sidebarOpen} onToggle={toggleSidebar} />
      </div>

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div style={styles.sidebarOverlay} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div style={styles.mainContent}>
        <Navbar onMenuClick={toggleSidebar} />
        <main style={{ flex: 1, padding: '24px 32px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};