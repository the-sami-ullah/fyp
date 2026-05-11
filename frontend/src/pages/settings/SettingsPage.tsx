export {};

import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './SettingsPage.css';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences'>('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+92 300 1234567',
    hospital: 'City Hospital',
    specialization: user?.role === 'Clinician' ? 'Radiology' : '',
  });
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReport: true,
    marketingEmails: false,
  });
  const [theme, setTheme] = useState('light');

  const handleProfileSave = () => {
    toast.success('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    toast('Password change feature coming soon', { icon: '🚧' });
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account preferences</p>
      </div>

      <div className="settings-container">
        <div className="settings-sidebar">
          <button className={`sidebar-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <span>👤</span> Profile
          </button>
          <button className={`sidebar-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <span>🔒</span> Security
          </button>
          <button className={`sidebar-item ${activeTab === 'preferences' ? 'active' : ''}`} onClick={() => setActiveTab('preferences')}>
            <span>⚙️</span> Preferences
          </button>
        </div>

        <div className="settings-content">
          {activeTab === 'profile' && (
            <div className="settings-section">
              <h2>Profile Information</h2>
              <div className="avatar-section">
                <div className="avatar-large">{user?.name?.charAt(0) || 'U'}</div>
                <button className="change-avatar-btn">Change Avatar</button>
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="form-input"
                />
              </div>

              {user?.role === 'Clinician' && (
                <div className="form-group">
                  <label>Hospital / Clinic</label>
                  <input
                    type="text"
                    value={profileData.hospital}
                    onChange={(e) => setProfileData({ ...profileData, hospital: e.target.value })}
                    className="form-input"
                  />
                </div>
              )}

              <button className="save-btn" onClick={handleProfileSave}>Save Changes</button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              
              <div className="security-item">
                <div>
                  <h3>Change Password</h3>
                  <p>Update your password regularly to keep your account secure</p>
                </div>
                <button className="security-btn" onClick={handlePasswordChange}>Change Password</button>
              </div>

              <div className="security-item">
                <div>
                  <h3>Two-Factor Authentication</h3>
                  <p>Add an extra layer of security to your account</p>
                </div>
                <button className="security-btn secondary">Enable 2FA</button>
              </div>

              <div className="security-item">
                <div>
                  <h3>Active Sessions</h3>
                  <p>Manage devices where you're logged in</p>
                </div>
                <button className="security-btn secondary">View Sessions</button>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="settings-section">
              <h2>Preferences</h2>

              <div className="preference-item">
                <div>
                  <h3>Theme</h3>
                  <p>Choose your preferred theme</p>
                </div>
                <div className="theme-options">
                  <button className={`theme-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')}>☀️ Light</button>
                  <button className={`theme-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => {
                    toast('Dark mode feature will be coming soon!', { icon: '🚧' });
                  }}>🌙 Dark</button>
                </div>
              </div>

              <div className="preference-item">
                <div>
                  <h3>Notifications</h3>
                  <p>Choose what notifications you want to receive</p>
                </div>
                <div className="notification-options">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={notifications.emailNotifications} onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })} />
                    Email Notifications
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={notifications.pushNotifications} onChange={(e) => setNotifications({ ...notifications, pushNotifications: e.target.checked })} />
                    Push Notifications
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={notifications.weeklyReport} onChange={(e) => setNotifications({ ...notifications, weeklyReport: e.target.checked })} />
                    Weekly Report
                  </label>
                </div>
              </div>

              <button className="save-btn">Save Preferences</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};