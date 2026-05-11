export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const MyProfile: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '+92 300 1234567',
    role: '',
    department: '',
    specialization: '',
    hospital: 'UET Teaching Hospital',
    dateOfBirth: '1990-05-15',
    gender: 'Male',
    address: '123 Medical District, Lahore, Pakistan',
    emergencyContact: '+92 300 7654321',
    bloodGroup: 'O+',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || '',
        role: user.role || 'Patient',
      }));
    }
  }, [user]);

  const handleSaveProfile = () => {
    setSaveStatus('Saving...');
    setTimeout(() => {
      setSaveStatus('✅ Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSaveStatus(''), 3000);
    }, 1000);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setSaveStatus('❌ New passwords do not match');
      setTimeout(() => setSaveStatus(''), 3000);
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setSaveStatus('❌ Password must be at least 6 characters');
      setTimeout(() => setSaveStatus(''), 3000);
      return;
    }
    setSaveStatus('Updating password...');
    setTimeout(() => {
      setSaveStatus('✅ Password changed successfully!');
      setShowChangePassword(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setSaveStatus(''), 3000);
    }, 1000);
  };

  const activityStats = [
    { label: 'Total Analyses', value: '24', icon: '🔬', color: '#3B82F6' },
    { label: 'Synthetic Images', value: '156', icon: '🎨', color: '#8B5CF6' },
    { label: 'Reports Generated', value: '12', icon: '📄', color: '#10B981' },
    { label: 'Login Sessions', value: '48', icon: '📱', color: '#F59E0B' },
  ];

  const styles: Record<string, React.CSSProperties> = {
    page: {
      minHeight: '100vh',
      background: '#F8FAFE',
      padding: '24px 32px',
    },
    container: {
      maxWidth: '1200px',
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
    profileGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1.5fr',
      gap: '32px',
    },
    // Profile Card
    profileCard: {
      background: '#FFFFFF',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      overflow: 'hidden',
    },
    profileCover: {
      height: '100px',
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
    },
    profileAvatarSection: {
      textAlign: 'center' as const,
      marginTop: '-40px',
      marginBottom: '20px',
    },
    profileAvatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #1A56DB, #8B5CF6)',
      border: '4px solid white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto',
      fontSize: '32px',
      fontWeight: 600,
      color: 'white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    profileName: {
      fontSize: '20px',
      fontWeight: 700,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    profileRole: {
      fontSize: '13px',
      color: '#6B7280',
      marginBottom: '16px',
      textTransform: 'capitalize' as const,
    },
    profileStats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
      padding: '20px',
      borderTop: '1px solid #EDF2F7',
      borderBottom: '1px solid #EDF2F7',
    },
    statItem: {
      textAlign: 'center' as const,
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 700,
      color: '#1A1F36',
    },
    statLabel: {
      fontSize: '11px',
      color: '#6B7280',
    },
    profileActions: {
      padding: '20px',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
    },
    actionBtn: {
      padding: '12px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      border: 'none',
      transition: 'all 0.2s',
    },
    // Form Card
    formCard: {
      background: '#FFFFFF',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      padding: '28px',
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      flexWrap: 'wrap' as const,
      gap: '16px',
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: 600,
      color: '#1A1F36',
    },
    editBtn: {
      padding: '8px 20px',
      background: isEditing ? '#10B981' : '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: '20px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px',
    },
    label: {
      fontSize: '13px',
      fontWeight: 500,
      color: '#4A5568',
    },
    input: {
      padding: '12px 16px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      backgroundColor: isEditing ? '#FFFFFF' : '#F8FAFE',
      color: isEditing ? '#1A1F36' : '#6B7280',
      outline: 'none',
      transition: 'all 0.2s',
    },
    saveBtn: {
      marginTop: '24px',
      padding: '14px',
      background: '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: 600,
      cursor: 'pointer',
      width: '100%',
    },
    statusMessage: {
      marginTop: '16px',
      padding: '12px',
      borderRadius: '10px',
      fontSize: '13px',
      textAlign: 'center' as const,
    },
    // Password Modal
    modalOverlay: {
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
      maxWidth: '450px',
      width: '90%',
    },
    modalTitle: {
      fontSize: '22px',
      fontWeight: 700,
      marginBottom: '20px',
      color: '#1A1F36',
    },
    modalInput: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      marginBottom: '16px',
    },
    modalButtons: {
      display: 'flex',
      gap: '12px',
      marginTop: '8px',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>My Profile</h1>
          <p style={styles.headerSubtitle}>Manage your personal information and account settings</p>
        </div>

        <div style={styles.profileGrid}>
          {/* Left Column - Profile Card */}
          <div style={styles.profileCard}>
            <div style={styles.profileCover}></div>
            <div style={styles.profileAvatarSection}>
              <div style={styles.profileAvatar}>
                {formData.fullName?.charAt(0) || 'U'}
              </div>
              <h2 style={styles.profileName}>{formData.fullName}</h2>
              <p style={styles.profileRole}>{formData.role}</p>
            </div>
            <div style={styles.profileStats}>
              {activityStats.map((stat, idx) => (
                <div key={idx} style={styles.statItem}>
                  <div style={styles.statValue}>{stat.value}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
            <div style={styles.profileActions}>
              <button 
                style={{ ...styles.actionBtn, background: '#1A56DB', color: 'white' }}
                onClick={() => setIsEditing(!isEditing)}
              >
                ✏️ {isEditing ? 'Cancel Editing' : 'Edit Profile'}
              </button>
              <button 
                style={{ ...styles.actionBtn, background: '#F8FAFE', border: '1px solid #EDF2F7', color: '#4A5568' }}
                onClick={() => setShowChangePassword(true)}
              >
                🔒 Change Password
              </button>
            </div>
          </div>

          {/* Right Column - Edit Form */}
          <div style={styles.formCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>Personal Information</h3>
              {isEditing && (
                <button style={styles.editBtn} onClick={handleSaveProfile}>
                  Save Changes
                </button>
              )}
            </div>

            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  style={styles.input}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  style={styles.input}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Date of Birth</label>
                <input
                  type="date"
                  style={styles.input}
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Gender</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Blood Group</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Department</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  disabled={!isEditing}
                  placeholder={formData.role === 'Clinician' ? 'Radiology' : 'N/A'}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Specialization</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  disabled={!isEditing}
                  placeholder={formData.role === 'Clinician' ? 'Orthopedics' : 'N/A'}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Hospital/Clinic</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.hospital}
                  onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Emergency Contact</label>
                <input
                  type="tel"
                  style={styles.input}
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div style={{ ...styles.formGroup, gridColumn: isMobile ? '1' : '1/-1' }}>
                <label style={styles.label}>Address</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
            </div>

            {saveStatus && (
              <div style={{ ...styles.statusMessage, background: saveStatus.includes('✅') ? '#E6F7E6' : '#FFE0E0', color: saveStatus.includes('✅') ? '#10B981' : '#EF4444' }}>
                {saveStatus}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {showChangePassword && (
        <div style={styles.modalOverlay} onClick={() => setShowChangePassword(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>Change Password</h3>
            <input
              type="password"
              style={styles.modalInput}
              placeholder="Current Password"
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
            />
            <input
              type="password"
              style={styles.modalInput}
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
            />
            <input
              type="password"
              style={styles.modalInput}
              placeholder="Confirm New Password"
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
            />
            <div style={styles.modalButtons}>
              <button style={{ ...styles.actionBtn, background: '#1A56DB', color: 'white', flex: 1 }} onClick={handleChangePassword}>
                Update Password
              </button>
              <button style={{ ...styles.actionBtn, background: '#EDF2F7', color: '#4A5568', flex: 1 }} onClick={() => setShowChangePassword(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};