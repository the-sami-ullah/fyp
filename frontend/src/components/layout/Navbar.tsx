export {};

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications, Notification } from '../../contexts/NotificationContext';

interface NavbarProps {
  onMenuClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAllNotifications } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    if (notification.link) {
      navigate(notification.link);
      setShowNotifications(false);
    }
  };

  const handleMarkAllRead = () => {
    markAllAsRead();
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all notifications?')) {
      clearAllNotifications();
    }
  };

  const getNotificationIconColor = (type: string) => {
    switch (type) {
      case 'success': return '#10B981';
      case 'warning': return '#F59E0B';
      case 'error': return '#EF4444';
      default: return '#1A56DB';
    }
  };

  const styles: Record<string, React.CSSProperties> = {
    navbar: {
      position: 'sticky' as const,
      top: 0,
      left: 0,
      right: 0,
      height: '70px',
      background: '#FFFFFF',
      borderBottom: '1px solid #EDF2F7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 999,
      backdropFilter: 'blur(8px)',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
    },
    menuToggle: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#4A5568',
      transition: 'all 0.2s',
    },
    searchBar: {
      flex: 1,
      maxWidth: '400px',
      margin: '0 24px',
      position: 'relative' as const,
    },
    searchIcon: {
      position: 'absolute' as const,
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '14px',
      color: '#9CA3AF',
    },
    searchInput: {
      width: '100%',
      padding: '10px 16px 10px 36px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      backgroundColor: '#F8FAFE',
      transition: 'all 0.2s',
      outline: 'none',
    },
    navbarActions: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    iconBtn: {
      position: 'relative' as const,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '10px',
      fontSize: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
    },
    notificationBadge: {
      position: 'absolute' as const,
      top: '0px',
      right: '0px',
      background: '#EF4444',
      color: 'white',
      fontSize: '10px',
      fontWeight: 600,
      padding: '2px 6px',
      borderRadius: '10px',
      minWidth: '16px',
    },
    dropdown: {
      position: 'absolute' as const,
      top: 'calc(100% + 8px)',
      right: 0,
      width: '380px',
      background: '#FFFFFF',
      borderRadius: '16px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.02)',
      border: '1px solid #EDF2F7',
      overflow: 'hidden',
      zIndex: 1000,
    },
    dropdownHeader: {
      padding: '16px 20px',
      borderBottom: '1px solid #EDF2F7',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dropdownTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: '#1A1F36',
      margin: 0,
    },
    headerActions: {
      display: 'flex',
      gap: '12px',
    },
    markAllBtn: {
      background: 'none',
      border: 'none',
      fontSize: '12px',
      color: '#1A56DB',
      cursor: 'pointer',
    },
    clearAllBtn: {
      background: 'none',
      border: 'none',
      fontSize: '12px',
      color: '#EF4444',
      cursor: 'pointer',
    },
    notificationsList: {
      maxHeight: '400px',
      overflowY: 'auto' as const,
    },
    emptyState: {
      padding: '40px 20px',
      textAlign: 'center' as const,
      color: '#9CA3AF',
    },
    notificationItem: {
      display: 'flex',
      gap: '12px',
      padding: '14px 20px',
      borderBottom: '1px solid #EDF2F7',
      cursor: 'pointer',
      transition: 'background 0.2s',
      position: 'relative' as const,
    },
    notificationIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '12px',
      background: '#F8FAFE',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
    },
    notificationContent: {
      flex: 1,
    },
    notificationTitle: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    notificationMessage: {
      fontSize: '12px',
      color: '#6B7280',
      marginBottom: '4px',
    },
    notificationTime: {
      fontSize: '10px',
      color: '#9CA3AF',
    },
    deleteBtn: {
      position: 'absolute' as const,
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      fontSize: '12px',
      cursor: 'pointer',
      color: '#9CA3AF',
      padding: '4px',
      borderRadius: '4px',
    },
    dropdownFooter: {
      padding: '12px 20px',
      borderTop: '1px solid #EDF2F7',
      textAlign: 'center' as const,
    },
    viewAllBtn: {
      background: 'none',
      border: 'none',
      fontSize: '13px',
      color: '#1A56DB',
      fontWeight: 500,
      cursor: 'pointer',
    },
    userMenuBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '6px 12px',
      background: '#F8FAFE',
      border: '1px solid #EDF2F7',
      borderRadius: '40px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    userAvatarSmall: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 600,
      fontSize: '14px',
    },
    userInfoSmall: {
      textAlign: 'left' as const,
    },
    userNameSmall: {
      fontSize: '13px',
      fontWeight: 600,
      color: '#1A1F36',
      display: 'block',
    },
    userRoleSmall: {
      fontSize: '10px',
      color: '#6B7280',
    },
    dropdownArrow: {
      fontSize: '10px',
      color: '#9CA3AF',
    },
    userDropdown: {
      width: '280px',
    },
    userHeader: {
      padding: '20px',
      display: 'flex',
      gap: '12px',
      alignItems: 'center',
      borderBottom: '1px solid #EDF2F7',
    },
    userAvatarLarge: {
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 700,
      fontSize: '22px',
    },
    userDetails: {
      flex: 1,
    },
    userFullname: {
      fontSize: '16px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    userEmail: {
      fontSize: '12px',
      color: '#6B7280',
    },
    dropdownMenu: {
      padding: '8px 0',
    },
    menuItem: {
      width: '100%',
      padding: '12px 20px',
      background: 'none',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      color: '#4A5568',
      cursor: 'pointer',
      transition: 'background 0.2s',
    },
    menuDivider: {
      margin: '8px 0',
      border: 'none',
      borderTop: '1px solid #EDF2F7',
    },
    logoutItem: {
      color: '#EF4444',
    },
    greetingText: {
      fontSize: '13px',
      color: '#6B7280',
      marginRight: '12px',
    },
  };

  return (
    <nav style={styles.navbar}>
      <button style={styles.menuToggle} onClick={onMenuClick}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <div style={styles.searchBar}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          style={styles.searchInput}
          placeholder="Search patients, analyses, or reports..."
        />
      </div>

      <div style={styles.navbarActions}>
        <span style={styles.greetingText}>{getGreeting()}, {user?.name?.split(' ')[0] || 'User'}</span>

        {/* Notifications */}
        <div style={{ position: 'relative' }} ref={notificationRef}>
          <button
            style={styles.iconBtn}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            {unreadCount > 0 && (
              <span style={styles.notificationBadge}>{unreadCount > 99 ? '99+' : unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div style={styles.dropdown}>
              <div style={styles.dropdownHeader}>
                <h4 style={styles.dropdownTitle}>Notifications</h4>
                <div style={styles.headerActions}>
                  {notifications.length > 0 && (
                    <>
                      <button style={styles.markAllBtn} onClick={handleMarkAllRead}>
                        Mark all read
                      </button>
                      <button style={styles.clearAllBtn} onClick={handleClearAll}>
                        Clear all
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div style={styles.notificationsList}>
                {notifications.length === 0 ? (
                  <div style={styles.emptyState}>
                    <span style={{ fontSize: '48px', display: 'block', marginBottom: '12px' }}>🔔</span>
                    <p>No notifications yet</p>
                    <p style={{ fontSize: '12px', marginTop: '8px' }}>We'll notify you when something arrives</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      style={{
                        ...styles.notificationItem,
                        background: !notif.read ? '#F8FAFE' : 'transparent',
                      }}
                      onClick={() => handleNotificationClick(notif)}
                    >
                      <div style={styles.notificationIcon}>{notif.icon}</div>
                      <div style={styles.notificationContent}>
                        <div style={styles.notificationTitle}>{notif.title}</div>
                        <div style={styles.notificationMessage}>{notif.message}</div>
                        <div style={styles.notificationTime}>{notif.time}</div>
                      </div>
                      <button
                        style={styles.deleteBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notif.id);
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
              {notifications.length > 0 && (
                <div style={styles.dropdownFooter}>
                  <button style={styles.viewAllBtn} onClick={() => navigate('/notifications')}>
                    View all notifications →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Menu */}
        <div style={{ position: 'relative' }} ref={userMenuRef}>
          <button
            style={styles.userMenuBtn}
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div style={styles.userAvatarSmall}>
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div style={styles.userInfoSmall}>
              <span style={styles.userNameSmall}>{user?.name?.split(' ')[0] || 'User'}</span>
              <span style={styles.userRoleSmall}>{user?.role || 'Guest'}</span>
            </div>
            <span style={styles.dropdownArrow}>▼</span>
          </button>

          {showUserMenu && (
            <div style={{ ...styles.dropdown, ...styles.userDropdown }}>
              <div style={styles.userHeader}>
                <div style={styles.userAvatarLarge}>
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div style={styles.userDetails}>
                  <div style={styles.userFullname}>{user?.name || 'User'}</div>
                  <div style={styles.userEmail}>{user?.email || 'user@osteox.com'}</div>
                </div>
              </div>
              <div style={styles.dropdownMenu}>
                <button style={styles.menuItem} onClick={() => navigate('/profile')}>
                  <span>👤</span> My Profile
                </button>
                <button style={styles.menuItem} onClick={() => navigate('/settings')}>
                  <span>⚙️</span> Settings
                </button>
                <button style={styles.menuItem} onClick={() => navigate('/help')}>
                  <span>❓</span> Help & Support
                </button>
                <hr style={styles.menuDivider} />
                <button style={{ ...styles.menuItem, ...styles.logoutItem }} onClick={logout}>
                  <span>🚪</span> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};