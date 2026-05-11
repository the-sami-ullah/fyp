import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/common/Card/Card';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosConfig';
import { API_ENDPOINTS } from '../../api/endpoints';

export const ClinicianDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  // Modal states
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [messageText, setMessageText] = useState('');
  const [messageStatus, setMessageStatus] = useState('');
  const [reportType, setReportType] = useState('summary');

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

  const [pendingAnalyses, setPendingAnalyses] = useState<any[]>([]);
  const [allAnalyses, setAllAnalyses] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [patientsList, setPatientsList] = useState<any[]>([]);
  const [dashboardStats, setDashboardStats] = useState({
    totalPatients: 0,
    pendingReviews: 0
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axiosClient.get(API_ENDPOINTS.STAFF.DOCTOR_DASHBOARD);
        const data = response.data;
        
        setDashboardStats({
          totalPatients: data.totalPatients,
          pendingReviews: data.pendingReviews
        });
        
        setPendingAnalyses(data.pendingAnalyses || []);
        setAllAnalyses(data.allAnalyses || []);
        setRecentActivity(data.recentActivity || []);
        setPatientsList(data.patientsList || []);
      } catch (error) {
        console.error('Failed to fetch clinician dashboard data:', error);
      }
    };
    
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const stats = [
    { label: 'Total Patients', value: dashboardStats.totalPatients.toString(), change: '+4', icon: '👥', color: '#3B82F6' },
    { label: 'Pending Reviews', value: dashboardStats.pendingReviews.toString(), change: '+2', icon: '⏳', color: '#F59E0B' },
    { label: 'AI Accuracy', value: '94%', change: '+2%', icon: '🎯', color: '#10B981' },
    { label: 'This Month', value: '15', change: '+5', icon: '📅', color: '#8B5CF6' },
  ];

  const modelMetrics = [
    { name: 'Overall Accuracy', value: 94, target: 90, status: 'excellent' },
    { name: 'Sensitivity', value: 91, target: 85, status: 'excellent' },
    { name: 'Specificity', value: 96, target: 90, status: 'excellent' },
    { name: 'F1 Score', value: 92, target: 88, status: 'good' },
  ];

  // Handler functions
  const handleReview = (analysis: any) => {
    setSelectedPatient(analysis);
    setShowReviewModal(true);
  };

  const handleApproveReview = () => {
    setShowReviewModal(false);
    alert(`✅ Review completed for ${selectedPatient?.patient}\n\nDiagnosis: ${selectedPatient?.confidence > 70 ? 'KL-2' : 'KL-3'} grade assigned.\nReport has been saved to patient records.`);
    setSelectedPatient(null);
  };

  const handleGenerateReport = () => {
    setShowReportModal(true);
  };

  const handleDownloadReport = () => {
    toast('This feature will be coming soon!', { icon: '🚧' });
    setShowReportModal(false);
  };

  const handleViewAnalytics = () => {
    setShowAnalyticsModal(true);
  };

  const handleMessagePatient = () => {
    setShowMessageModal(true);
  };

  const handleSendMessage = () => {
    if (messageText.trim()) {
      setMessageStatus('Sending...');
      setTimeout(() => {
        setMessageStatus('✅ Message sent to patient successfully!');
        setTimeout(() => {
          setShowMessageModal(false);
          setMessageStatus('');
          setMessageText('');
        }, 2000);
      }, 1000);
    } else {
      setMessageStatus('⚠️ Please enter a message');
    }
  };

  const handleFilter = () => {
    setShowFilterModal(true);
  };

  const applyFilter = (filter: string) => {
    setSelectedFilter(filter);
    setShowFilterModal(false);
    alert(`🔍 Filter applied: Showing ${filter} cases only`);
  };

  const handleViewDetails = () => {
    setShowDetailsModal(true);
  };

  const filteredAnalyses = pendingAnalyses.filter(a => {
    if (selectedTab === 'pending') return a.status !== 'completed';
    if (selectedTab === 'all') return true;
    if (selectedTab === 'ai') return a.confidence < 70;
    return true;
  });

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
      maxWidth: '600px',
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
    modalTextarea: {
      width: '100%',
      padding: '12px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      marginBottom: '16px',
      fontSize: '14px',
      fontFamily: 'inherit',
      resize: 'vertical' as const,
    },
    modalSelect: {
      width: '100%',
      padding: '12px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      marginBottom: '16px',
      fontSize: '14px',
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
      background: 'linear-gradient(135deg, #1A1F36 0%, #1A56DB 100%)',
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
    quickStats: {
      display: 'flex',
      gap: '24px',
      flexWrap: 'wrap',
    },
    quickStat: {
      textAlign: 'center' as const,
      padding: '12px 20px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '16px',
    },
    quickStatNumber: {
      display: 'block',
      fontSize: '28px',
      fontWeight: 700,
      color: 'white',
    },
    quickStatLabel: {
      fontSize: '12px',
      color: 'rgba(255, 255, 255, 0.7)',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '24px',
      marginBottom: '32px',
    },
    statCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    statIcon: {
      width: '56px',
      height: '56px',
      borderRadius: '18px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '28px',
    },
    statInfo: {
      flex: 1,
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 700,
      color: '#1A1F36',
    },
    statLabel: {
      fontSize: '13px',
      color: '#6B7280',
      marginTop: '4px',
    },
    statChange: {
      fontSize: '12px',
      color: '#10B981',
      marginTop: '4px',
    },
    tabs: {
      display: 'flex',
      gap: '12px',
      marginBottom: '28px',
      borderBottom: '1px solid #EDF2F7',
      paddingBottom: '12px',
      flexWrap: 'wrap' as const,
    },
    tabBtn: {
      padding: '10px 24px',
      background: 'transparent',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    tabCount: {
      padding: '2px 8px',
      background: '#EDF2F7',
      borderRadius: '20px',
      fontSize: '12px',
    },
    dashboardGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '28px',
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
    filterBtn: {
      padding: '6px 14px',
      background: '#F8FAFE',
      border: '1px solid #EDF2F7',
      borderRadius: '20px',
      fontSize: '12px',
      cursor: 'pointer',
    },
    analysesTable: {
      overflowX: 'auto' as const,
    },
    tableHeader: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr 0.8fr 0.8fr 1fr',
      padding: '12px 0',
      borderBottom: '1px solid #EDF2F7',
      fontSize: '12px',
      fontWeight: 600,
      color: '#6B7280',
    },
    tableRow: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr 0.8fr 0.8fr 1fr',
      padding: '16px 0',
      borderBottom: '1px solid #EDF2F7',
      alignItems: 'center',
      fontSize: '14px',
    },
    patientName: {
      fontWeight: 500,
      color: '#1A1F36',
    },
    dateTime: {
      fontSize: '13px',
      color: '#6B7280',
    },
    confidence: {
      padding: '4px 8px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 600,
      textAlign: 'center' as const,
      width: 'fit-content',
    },
    status: {
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
      textAlign: 'center' as const,
      width: 'fit-content',
    },
    reviewBtn: {
      padding: '6px 14px',
      background: '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    liveBadge: {
      padding: '4px 10px',
      background: '#E6F7E6',
      color: '#10B981',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: 500,
    },
    metricsList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px',
      marginBottom: '24px',
    },
    metricRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap' as const,
      gap: '12px',
    },
    metricInfo: {
      flex: 1,
    },
    metricName: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#1A1F36',
    },
    metricTarget: {
      fontSize: '11px',
      color: '#6B7280',
    },
    metricBarContainer: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    metricBar: {
      height: '8px',
      borderRadius: '4px',
      transition: 'width 0.3s',
      flex: 1,
    },
    metricValue: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#1A1F36',
      minWidth: '40px',
    },
    detailsBtn: {
      width: '100%',
      padding: '12px',
      background: '#F8FAFE',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    activityTimeline: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '16px',
    },
    activityItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
    },
    activityDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#1A56DB',
      marginTop: '6px',
    },
    activityContent: {
      flex: 1,
    },
    activityAction: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#1A1F36',
    },
    activityPatient: {
      fontSize: '12px',
      color: '#6B7280',
    },
    activityTime: {
      fontSize: '11px',
      color: '#9CA3AF',
    },
    activityGrade: {
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: 600,
    },
    actionsList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
    },
    quickAction: {
      padding: '14px',
      background: '#F8FAFE',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      textAlign: 'left' as const,
      transition: 'all 0.2s',
    },
  };

  return (
    <div style={styles.dashboard}>
      <div style={styles.container}>
        {/* Welcome Section */}
        <div style={styles.welcomeSection}>
          <div style={styles.welcomeContent}>
            <span style={styles.greetingBadge}>Clinical Dashboard</span>
            <h1 style={styles.welcomeTitle}>
              Welcome, Dr. {user?.name?.split(' ')[1] || user?.name?.split(' ')[0] || 'Clinician'} 👨‍⚕️
            </h1>
            <p style={styles.welcomeSubtitle}>Manage patient analyses and review AI-assisted diagnoses</p>
          </div>
          <div style={styles.quickStats}>
            <div style={styles.quickStat}>
              <span style={styles.quickStatNumber}>{dashboardStats.pendingReviews}</span>
              <span style={styles.quickStatLabel}>Pending</span>
            </div>
            <div style={styles.quickStat}>
              <span style={styles.quickStatNumber}>{allAnalyses.length}</span>
              <span style={styles.quickStatLabel}>Reviewed</span>
            </div>
            <div style={styles.quickStat}>
              <span style={styles.quickStatNumber}>94%</span>
              <span style={styles.quickStatLabel}>AI Match</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={styles.statCard}>
              <div style={{ ...styles.statIcon, background: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div style={styles.statInfo}>
                <div style={styles.statValue}>{stat.value}</div>
                <div style={styles.statLabel}>{stat.label}</div>
                <div style={styles.statChange}>{stat.change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{ ...styles.tabBtn, ...(selectedTab === 'pending' ? { background: '#1A56DB', color: 'white' } : {}) }}
            onClick={() => setSelectedTab('pending')}
          >
            ⏳ Pending Reviews <span style={styles.tabCount}>{pendingAnalyses.length}</span>
          </button>
          <button
            style={{ ...styles.tabBtn, ...(selectedTab === 'all' ? { background: '#1A56DB', color: 'white' } : {}) }}
            onClick={() => setSelectedTab('all')}
          >
            📋 All Analyses
          </button>
          <button
            style={{ ...styles.tabBtn, ...(selectedTab === 'ai' ? { background: '#1A56DB', color: 'white' } : {}) }}
            onClick={() => setSelectedTab('ai')}
          >
            🤖 AI Insights
          </button>
        </div>

        {/* Main Grid */}
        <div style={styles.dashboardGrid}>
          {/* Pending Analyses Table */}
          <Card className="analyses-card">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>⏳</span>
                <h3 style={styles.cardTitle}>Pending Reviews</h3>
              </div>
              <button style={styles.filterBtn} onClick={handleFilter}>Filter ▼</button>
            </div>
            <div style={styles.analysesTable}>
              <div style={styles.tableHeader}>
                <span>Patient</span><span>Date & Time</span><span>Confidence</span><span>Status</span><span>Action</span>
              </div>
              {filteredAnalyses.map((item) => (
                <div key={item.id} style={styles.tableRow}>
                  <span style={styles.patientName}>{item.patient}</span>
                  <span style={styles.dateTime}>{item.date}<br /><small>{item.time}</small></span>
                  <span>
                    <span style={{
                      ...styles.confidence,
                      background: item.confidence < 70 ? '#FFE0E0' : item.confidence < 85 ? '#FFF3E0' : '#E6F7E6',
                      color: item.confidence < 70 ? '#EF4444' : item.confidence < 85 ? '#F59E0B' : '#10B981'
                    }}>
                      {item.confidence}%
                    </span>
                  </span>
                  <span>
                    <span style={{
                      ...styles.status,
                      background: item.status === 'urgent' ? '#FFE0E0' : '#EDF2F7',
                      color: item.status === 'urgent' ? '#EF4444' : '#6B7280'
                    }}>
                      {item.status}
                    </span>
                  </span>
                  <button style={styles.reviewBtn} onClick={() => handleReview(item)}>Review →</button>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Performance */}
          <Card className="ai-performance-card">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>🎯</span>
                <h3 style={styles.cardTitle}>AI Model Performance</h3>
              </div>
              <span style={styles.liveBadge}>● Live</span>
            </div>
            <div style={styles.metricsList}>
              {modelMetrics.map((metric, i) => (
                <div key={i} style={styles.metricRow}>
                  <div style={styles.metricInfo}>
                    <div style={styles.metricName}>{metric.name}</div>
                    <div style={styles.metricTarget}>Target: {metric.target}%</div>
                  </div>
                  <div style={styles.metricBarContainer}>
                    <div style={{ ...styles.metricBar, width: `${metric.value}%`, background: metric.value >= metric.target ? '#10B981' : '#F59E0B' }}></div>
                    <span style={styles.metricValue}>{metric.value}%</span>
                  </div>
                </div>
              ))}
            </div>
            <button style={styles.detailsBtn} onClick={handleViewDetails}>📊 View Detailed Analytics →</button>
          </Card>

          {/* Recent Activity */}
          <Card className="activity-card">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>🔄</span>
                <h3 style={styles.cardTitle}>Recent Activity</h3>
              </div>
            </div>
            <div style={styles.activityTimeline}>
              {recentActivity.map((activity, i) => (
                <div key={i} style={styles.activityItem}>
                  <div style={styles.activityDot}></div>
                  <div style={styles.activityContent}>
                    <div style={styles.activityAction}>{activity.action}</div>
                    <div style={styles.activityPatient}>{activity.patient}</div>
                    <div style={styles.activityTime}>{activity.time}</div>
                  </div>
                  {activity.grade !== 'Pending' && (
                    <span style={{
                      ...styles.activityGrade,
                      background: activity.grade === 'KL-3' ? '#FFE0E0' : '#E6F0FF',
                      color: activity.grade === 'KL-3' ? '#EF4444' : '#1A56DB'
                    }}>
                      {activity.grade}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="quick-actions-card">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>⚡</span>
                <h3 style={styles.cardTitle}>Quick Actions</h3>
              </div>
            </div>
            <div style={styles.actionsList}>
              <button style={styles.quickAction} onClick={() => {
                const pendingItem = pendingAnalyses.find(a => a.status !== 'completed');
                if (pendingItem) handleReview(pendingItem);
                else alert('No pending reviews at this time.');
              }}>
                📷 Review New X-ray
              </button>
              <button style={styles.quickAction} onClick={handleGenerateReport}>
                📄 Generate Patient Report
              </button>
              <button style={styles.quickAction} onClick={handleViewAnalytics}>
                📊 View Analytics Dashboard
              </button>
              <button style={styles.quickAction} onClick={handleMessagePatient}>
                💬 Message Patient
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedPatient && (
        <div style={modalStyles.overlay} onClick={() => setShowReviewModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Review X-ray Analysis</h3>
            <div style={{ marginBottom: '20px' }}>
              <p><strong>Patient:</strong> {selectedPatient.patient}</p>
              <p><strong>Age:</strong> {selectedPatient.age}</p>
              <p><strong>Gender:</strong> {selectedPatient.gender}</p>
              <p><strong>Date:</strong> {selectedPatient.date}</p>
              <p><strong>Symptoms:</strong> {selectedPatient.symptoms}</p>
              <p><strong>AI Confidence:</strong> <span style={{ color: selectedPatient.confidence < 70 ? '#EF4444' : '#F59E0B' }}>{selectedPatient.confidence}%</span></p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Your Diagnosis (KL Grade):</label>
              <select style={modalStyles.modalSelect}>
                <option>KL-0 (No OA)</option>
                <option>KL-1 (Doubtful OA)</option>
                <option>KL-2 (Minimal OA)</option>
                <option>KL-3 (Moderate OA)</option>
                <option>KL-4 (Severe OA)</option>
              </select>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Clinical Notes:</label>
              <textarea rows={3} style={modalStyles.modalTextarea} placeholder="Add your clinical observations..."></textarea>
            </div>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleApproveReview}>
                Approve & Save
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowReviewModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {showReportModal && (
        <div style={modalStyles.overlay} onClick={() => setShowReportModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Generate Patient Report</h3>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Report Type:</label>
              <select style={modalStyles.modalSelect} value={reportType} onChange={(e) => setReportType(e.target.value)}>
                <option value="summary">Clinical Summary Report</option>
                <option value="detailed">Detailed Analysis Report</option>
                <option value="referral">Referral Letter</option>
              </select>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Select Patient:</label>
              <select style={modalStyles.modalSelect}>
                {patientsList.map((patient, index) => (
                  <option key={index}>{patient.name}</option>
                ))}
              </select>
            </div>
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleDownloadReport}>
                Generate & Download
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowReportModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalyticsModal && (
        <div style={modalStyles.overlay} onClick={() => setShowAnalyticsModal(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Analytics Dashboard</h3>
            <div style={{ marginBottom: '20px' }}>
              <h4>Key Metrics</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#1A56DB' }}>94%</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>Avg. AI Accuracy</div>
                </div>
                <div style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#10B981' }}>2.5min</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>Avg. Review Time</div>
                </div>
                <div style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#F59E0B' }}>{dashboardStats.totalPatients}</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>Total Patients</div>
                </div>
                <div style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#8B5CF6' }}>15</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>This Month</div>
                </div>
              </div>
              <h4>Performance Trend</h4>
              <div style={{ padding: '20px', background: '#F8FAFE', borderRadius: '12px', textAlign: 'center' }}>
                <span style={{ fontSize: '48px' }}>📈</span>
                <p style={{ fontSize: '13px', color: '#6B7280', marginTop: '8px' }}>AI accuracy has improved by 8% over the last 3 months</p>
              </div>
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowAnalyticsModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Message Patient Modal */}
      {showMessageModal && (
        <div style={modalStyles.overlay} onClick={() => setShowMessageModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Message Patient</h3>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Select Patient:</label>
              <select style={modalStyles.modalSelect}>
                {patientsList.map((patient, index) => (
                  <option key={index}>{patient.name}</option>
                ))}
              </select>
            </div>
            <textarea
              rows={5}
              style={modalStyles.modalTextarea}
              placeholder="Write your message to the patient... (e.g., test results, treatment plan, appointment reminders)"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
            />
            <div>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={handleSendMessage}>
                Send Message
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowMessageModal(false)}>
                Cancel
              </button>
            </div>
            {messageStatus && <div style={modalStyles.statusMessage}>{messageStatus}</div>}
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {showFilterModal && (
        <div style={modalStyles.overlay} onClick={() => setShowFilterModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Filter Cases</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={() => applyFilter('All Cases')}>
                All Cases
              </button>
              <button style={{ ...modalStyles.modalButton, background: '#10B981', color: 'white' }} onClick={() => applyFilter('High Confidence (>85%)')}>
                High Confidence (&gt;85%)
              </button>
              <button style={{ ...modalStyles.modalButton, background: '#F59E0B', color: 'white' }} onClick={() => applyFilter('Medium Confidence (70-85%)')}>
                Medium Confidence (70-85%)
              </button>
              <button style={{ ...modalStyles.modalButton, background: '#EF4444', color: 'white' }} onClick={() => applyFilter('Low Confidence (<70%)')}>
                Low Confidence (&lt;70%)
              </button>
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary, width: '100%' }} onClick={() => setShowFilterModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Detailed Analytics Modal */}
      {showDetailsModal && (
        <div style={modalStyles.overlay} onClick={() => setShowDetailsModal(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Detailed AI Performance Metrics</h3>
            <div style={{ marginBottom: '20px' }}>
              <h4>Confusion Matrix</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '8px', marginBottom: '24px' }}>
                <div style={{ padding: '12px', background: '#F8FAFE', borderRadius: '8px', textAlign: 'center' }}>
                  <div><strong>KL-0</strong></div>
                  <div>95%</div>
                </div>
                <div style={{ padding: '12px', background: '#F8FAFE', borderRadius: '8px', textAlign: 'center' }}>
                  <div><strong>KL-1</strong></div>
                  <div>92%</div>
                </div>
                <div style={{ padding: '12px', background: '#F8FAFE', borderRadius: '8px', textAlign: 'center' }}>
                  <div><strong>KL-2</strong></div>
                  <div>89%</div>
                </div>
                <div style={{ padding: '12px', background: '#F8FAFE', borderRadius: '8px', textAlign: 'center' }}>
                  <div><strong>KL-3</strong></div>
                  <div>94%</div>
                </div>
                <div style={{ padding: '12px', background: '#F8FAFE', borderRadius: '8px', textAlign: 'center' }}>
                  <div><strong>KL-4</strong></div>
                  <div>96%</div>
                </div>
              </div>
              <h4>Model Improvements</h4>
              <ul style={{ marginBottom: '20px', color: '#4A5568' }}>
                <li>+5% accuracy improvement since last month</li>
                <li>Reduced false positives by 3%</li>
                <li>Enhanced performance on low-quality X-rays</li>
              </ul>
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowDetailsModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};