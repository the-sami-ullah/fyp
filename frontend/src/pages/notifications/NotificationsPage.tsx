export {};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../../contexts/NotificationContext';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markAsRead, markAllAsRead, deleteNotification, clearAllNotifications } = useNotifications();
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const handleNotificationClick = (notification: any) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    if (notification.link) {
      navigate(notification.link);
    }
  };

  const styles: Record<string, React.CSSProperties> = {
    page: {
      minHeight: '100vh',
      background: '#F8FAFE',
      padding: '24px 32px',
    },
    container: {
      maxWidth: '900px',
      margin: '0 auto',
    },
    header: {
      marginBottom: '32px',
    },
    headerTitle: {
      fontSize: '28px',
      fontWeight: 700,
      color: '#1A1F36',
      marginBottom: '8px',
    },
    headerSubtitle: {
      fontSize: '14px',
      color: '#6B7280',
    },
    filterBar: {
      display: 'flex',
      gap: '12px',
      marginBottom: '24px',
      flexWrap: 'wrap' as const,
    },
    filterBtn: {
      padding: '8px 20px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      border: '1px solid #EDF2F7',
      background: '#FFFFFF',
      transition: 'all 0.2s',
    },
    actionsBar: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      marginBottom: '24px',
    },
    actionBtn: {
      padding: '8px 16px',
      borderRadius: '10px',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.2s',
    },
    notificationsList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
    },
    notificationCard: {
      background: '#FFFFFF',
      borderRadius: '16px',
      border: '1px solid #EDF2F7',
      padding: '20px',
      display: 'flex',
      gap: '16px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    notificationIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '14px',
      background: '#F8FAFE',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
    },
    notificationContent: {
      flex: 1,
    },
    notificationTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '6px',
    },
    notificationMessage: {
      fontSize: '14px',
      color: '#6B7280',
      marginBottom: '8px',
      lineHeight: 1.5,
    },
    notificationMeta: {
      display: 'flex',
      gap: '16px',
      fontSize: '12px',
      color: '#9CA3AF',
    },
    deleteIcon: {
      padding: '8px',
      borderRadius: '8px',
      cursor: 'pointer',
      color: '#9CA3AF',
      transition: 'all 0.2s',
    },
    emptyState: {
      textAlign: 'center' as const,
      padding: '60px 20px',
      background: '#FFFFFF',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Notifications</h1>
          <p style={styles.headerSubtitle}>Stay updated with your OsteoX activity</p>
        </div>

        <div style={styles.filterBar}>
          <button
            style={{
              ...styles.filterBtn,
              ...(filter === 'all' ? { background: '#1A56DB', color: 'white', borderColor: '#1A56DB' } : {}),
            }}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            style={{
              ...styles.filterBtn,
              ...(filter === 'unread' ? { background: '#1A56DB', color: 'white', borderColor: '#1A56DB' } : {}),
            }}
            onClick={() => setFilter('unread')}
          >
            Unread
          </button>
          <button
            style={{
              ...styles.filterBtn,
              ...(filter === 'read' ? { background: '#1A56DB', color: 'white', borderColor: '#1A56DB' } : {}),
            }}
            onClick={() => setFilter('read')}
          >
            Read
          </button>
        </div>

        <div style={styles.actionsBar}>
          <button
            style={{ ...styles.actionBtn, background: '#1A56DB', color: 'white' }}
            onClick={markAllAsRead}
          >
            Mark all as read
          </button>
          <button
            style={{ ...styles.actionBtn, background: '#EDF2F7', color: '#EF4444' }}
            onClick={() => {
              if (window.confirm('Clear all notifications?')) {
                clearAllNotifications();
              }
            }}
          >
            Clear all
          </button>
        </div>

        <div style={styles.notificationsList}>
          {filteredNotifications.length === 0 ? (
            <div style={styles.emptyState}>
              <span style={{ fontSize: '64px', display: 'block', marginBottom: '16px' }}>🔔</span>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>No notifications</h3>
              <p style={{ color: '#6B7280' }}>You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                style={{
                  ...styles.notificationCard,
                  ...(!notif.read ? { background: '#F8FAFE', borderLeft: `4px solid #1A56DB` } : {}),
                }}
                onClick={() => handleNotificationClick(notif)}
              >
                <div style={styles.notificationIcon}>{notif.icon}</div>
                <div style={styles.notificationContent}>
                  <div style={styles.notificationTitle}>{notif.title}</div>
                  <div style={styles.notificationMessage}>{notif.message}</div>
                  <div style={styles.notificationMeta}>
                    <span>{notif.time}</span>
                    {!notif.read && <span style={{ color: '#1A56DB' }}>● Unread</span>}
                  </div>
                </div>
                <div
                  style={styles.deleteIcon}
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notif.id);
                  }}
                >
                  ✕
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};