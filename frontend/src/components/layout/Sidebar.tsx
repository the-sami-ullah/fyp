export {};

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logoImg from '../../assets/img2.webp';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: ('Patient' | 'Clinician' | 'Researcher' | 'Admin')[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: '📊', roles: ['Patient', 'Clinician', 'Researcher', 'Admin'] },
  { label: 'Upload X-ray', path: '/upload', icon: '📷', roles: ['Patient', 'Clinician', 'Researcher'] },
  { label: 'My Analysis', path: '/analysis', icon: '🔬', roles: ['Patient', 'Clinician', 'Researcher'] },
  { label: 'Synthetic Gallery', path: '/synthetic', icon: '🎨', roles: ['Researcher', 'Clinician'] },
  { label: 'Exercise Plan', path: '/exercise', icon: '🏃', roles: ['Patient', 'Clinician'] },
  { label: 'Reports', path: '/reports', icon: '📄', roles: ['Patient', 'Clinician', 'Researcher', 'Admin'] },
  { label: 'Admin Panel', path: '/admin', icon: '⚙️', roles: ['Admin'] },
  { label: 'Settings', path: '/settings', icon: '⚙️', roles: ['Patient', 'Clinician', 'Researcher', 'Admin'] },
];

interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed: externalCollapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  
  const isCollapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;
  
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  const filteredNavItems = navItems.filter(item =>
    user ? item.roles.includes(user.role) : false
  );

  const styles: Record<string, React.CSSProperties> = {
    sidebar: {
      width: isCollapsed ? '80px' : '260px',
      height: '100vh',
      background: '#FFFFFF',
      borderRight: '1px solid #EDF2F7',
      display: 'flex',
      flexDirection: 'column' as const,
      transition: 'width 0.3s ease',
      position: 'sticky' as const,
      top: 0,
      left: 0,
      overflowX: 'hidden' as const,
    },
    sidebarHeader: {
      padding: isCollapsed ? '20px 16px' : '24px 20px',
      borderBottom: '1px solid #EDF2F7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    logoIcon: {
      fontSize: '28px',
      fontWeight: 500,
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      whiteSpace: 'nowrap' as const,
    },
    collapseBtn: {
      background: '#F8FAFE',
      border: '1px solid #EDF2F7',
      borderRadius: '8px',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'all 0.2s',
    },
    sidebarNav: {
      flex: 1,
      padding: '20px 12px',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '4px',
    },
    navItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      background: 'none',
      border: 'none',
      borderRadius: '12px',
      width: '100%',
      cursor: 'pointer',
      transition: 'all 0.2s',
      color: '#4A5568',
    },
    navIcon: {
      fontSize: '20px',
      minWidth: '24px',
    },
    navLabel: {
      fontSize: '14px',
      fontWeight: 500,
      whiteSpace: 'nowrap' as const,
    },
    sidebarFooter: {
      padding: isCollapsed ? '20px 12px' : '20px',
      borderTop: '1px solid #EDF2F7',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    userAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 600,
      fontSize: '16px',
      minWidth: '40px',
    },
    userDetails: {
      flex: 1,
      overflow: 'hidden',
    },
    userName: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#1A1F36',
      whiteSpace: 'nowrap' as const,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    userRole: {
      fontSize: '11px',
      color: '#6B7280',
      textTransform: 'capitalize' as const,
    },
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarHeader}>
        <div style={styles.logo} onClick={() => navigate('/dashboard')}>
          <img 
            src={logoImg} 
            alt="OsteoX Logo" 
            style={{ 
              width: isCollapsed ? '40px' : '32px', 
              height: isCollapsed ? '40px' : '32px', 
              borderRadius: '8px',
              objectFit: 'cover'
            }} 
          />
          {!isCollapsed && <span style={styles.logoText}>OsteoX</span>}
        </div>
        <button style={styles.collapseBtn} onClick={handleToggle}>
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav style={styles.sidebarNav}>
        {filteredNavItems.map((item) => (
          <button
            key={item.path}
            style={{
              ...styles.navItem,
              ...(location.pathname === item.path ? {
                background: '#E6F0FF',
                color: '#1A56DB',
              } : {}),
            }}
            onClick={() => navigate(item.path)}
            title={isCollapsed ? item.label : ''}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            {!isCollapsed && <span style={styles.navLabel}>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div style={styles.sidebarFooter}>
        <div style={styles.userInfo}>
          <div style={styles.userAvatar}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          {!isCollapsed && (
            <div style={styles.userDetails}>
              <div style={styles.userName}>{user?.name?.split(' ')[0] || 'User'}</div>
              <div style={styles.userRole}>{user?.role || 'Guest'}</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};