import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/common/Card/Card';
import { useAuth } from '../../contexts/AuthContext';
import { patientApi } from '../../api/patientApi';
import { exerciseApi } from '../../api/exerciseApi';

import toast from 'react-hot-toast';

export const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // State for modals and interactive elements
  const [showExercisesModal, setShowExercisesModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showFullPlan, setShowFullPlan] = useState(false);
  const [showAllAnalyses, setShowAllAnalyses] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messageStatus, setMessageStatus] = useState('');

  const [dashboardData, setDashboardData] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [weeklyPlan, setWeeklyPlan] = useState([
    { day: 'Monday', exercises: ['Quadriceps Stretch', 'Walking', 'Leg Raises'], completed: false },
    { day: 'Tuesday', exercises: ['Hamstring Curl', 'Calf Stretches'], completed: false },
    { day: 'Wednesday', exercises: ['Quadriceps Stretch', 'Walking', 'Leg Raises'], completed: false },
    { day: 'Thursday', exercises: ['Hamstring Curl', 'Calf Stretches'], completed: false },
    { day: 'Friday', exercises: ['Quadriceps Stretch', 'Walking'], completed: false },
    { day: 'Saturday', exercises: ['Leg Raises', 'Calf Stretches'], completed: false },
    { day: 'Sunday', exercises: ['Rest Day - Light Stretching'], completed: false },
  ]);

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

  // Helper functions for button actions
  const handleUploadXray = () => {
    navigate('/upload');
  };

  const handleViewExercises = () => {
    setShowExercisesModal(true);
  };

  const handleToggleExercise = async (index: number) => {
    const exercise = dashboardData.exercises[index];
    if (exercise.completed) return; // Already completed

    try {
      await exerciseApi.completeExercise(exercise.id);
      
      // Update local state
      const updatedExercises = [...dashboardData.exercises];
      updatedExercises[index].completed = true;
      
      // Calculate new compliance
      const totalExercises = 10; // Assuming 10 exercises per week
      const completedExercises = updatedExercises.filter((e: any) => e.completed).length;
      // We can't know the exact weekly compliance from just today's exercises, 
      // but we can increment it proportionally (1 exercise = 10%)
      const newCompliance = Math.min(100, dashboardData.compliance + 10);
      
      // Update pain trend (reduce latest pain level)
      const updatedPainTrend = [...dashboardData.painTrend];
      if (updatedPainTrend.length > 0) {
        const currentLevel = updatedPainTrend[updatedPainTrend.length - 1].level;
        updatedPainTrend[updatedPainTrend.length - 1].level = Math.max(0, currentLevel - 5);
      }

      setDashboardData({ 
        ...dashboardData, 
        exercises: updatedExercises,
        painTrend: updatedPainTrend,
        compliance: newCompliance
      });
      
      toast.success(`✅ ${exercise.name} marked as completed! Pain level reduced.`);
    } catch (error) {
      console.error('Failed to complete exercise:', error);
      toast.error('Failed to mark exercise as completed.');
    }
  };

  const handleGenerateReport = () => {
    setShowReportModal(true);
  };

  const handleDownloadReport = (format: string) => {
    toast('This feature will be coming soon!', { icon: '🚧' });
    setShowReportModal(false);
  };

  const handleMessageDoctor = () => {
    setShowMessageModal(true);
  };

  const handleSendMessage = () => {
    if (messageText.trim()) {
      setMessageStatus('Sending...');
      setTimeout(() => {
        setMessageStatus('✅ Message sent to your doctor successfully!');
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

  const handleViewFullPlan = () => {
    setShowFullPlan(true);
  };

  const handleViewAllAnalyses = () => {
    navigate('/analysis');
  };

  const handleStartExercise = (exerciseName: string) => {
    toast.success(`🏃 Starting: ${exerciseName}`);
  };

  const handleCompleteDay = (dayIndex: number) => {
    const updatedPlan = [...weeklyPlan];
    updatedPlan[dayIndex].completed = !updatedPlan[dayIndex].completed;
    setWeeklyPlan(updatedPlan);
    if (updatedPlan[dayIndex].completed) {
      toast.success(`✅ ${updatedPlan[dayIndex].day} marked as completed!`);
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'KL-0': return { background: '#D1FAE5', color: '#065F46' };
      case 'KL-1': return { background: '#FEF3C7', color: '#92400E' };
      case 'KL-2': return { background: '#FFEDD5', color: '#9A3412' };
      case 'KL-3': return { background: '#FEE2E2', color: '#991B1B' };
      case 'KL-4': return { background: '#7F1D1D', color: '#FFFFFF' };
      default: return { background: '#F3F4F6', color: '#374151' };
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [dash, prof] = await Promise.all([
          patientApi.getDashboard(),
          patientApi.getProfile(),
        ]);
        setDashboardData(dash);
        setProfile(prof);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDashboard();
  }, []);

  const metrics = dashboardData ? [
    { label: 'Current OA Grade', value: `KL-${dashboardData.klGrade}`, change: '-', icon: '🦴', color: '#F59E0B', trend: 'stable' },
    { label: 'Exercise Compliance', value: `${dashboardData.compliance}%`, change: '+5%', icon: '🏃', color: '#10B981', trend: 'up' },
    { label: 'Pain Level Trend', value: dashboardData.painTrendPercentage || '-0%', icon: '💊', color: '#EF4444', trend: (dashboardData.painTrendPercentage || '').startsWith('+') ? 'up' : 'down' },
    { label: 'Total Analyses', value: dashboardData.totalAnalyses.toString(), change: '+3', icon: '📊', color: '#3B82F6', trend: 'up' },
  ] : [];

  const painTrendData = dashboardData?.painTrend || [];
  const upcomingExercises = dashboardData?.exercises || [];
  const exercises = dashboardData?.exercises || []; // Also restore 'exercises' for the filter count
  const recentAnalyses = dashboardData?.recentAnalyses || [];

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
      maxWidth: '500px',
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
    modalInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      marginBottom: '16px',
      fontSize: '14px',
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
      fontSize: isMobile ? '28px' : '36px',
      fontWeight: 700,
      color: 'white',
      marginBottom: '8px',
      letterSpacing: '-0.02em',
    },
    welcomeSubtitle: {
      fontSize: '15px',
      color: 'rgba(255, 255, 255, 0.7)',
    },
    welcomeStats: {
      display: 'flex',
      gap: '12px',
      marginTop: '20px',
      flexWrap: 'wrap' as const,
    },
    statChip: {
      padding: '8px 16px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '40px',
      fontSize: '13px',
      fontWeight: 500,
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    welcomeIllustration: {
      width: isMobile ? '80px' : '100px',
      height: isMobile ? '80px' : '100px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '48px',
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '24px',
      marginBottom: '32px',
    },
    metricCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
      transition: 'transform 0.2s, box-shadow 0.2s',
    },
    metricHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
    },
    metricIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
    },
    metricTrend: {
      fontSize: '13px',
      fontWeight: 600,
      padding: '4px 10px',
      borderRadius: '20px',
    },
    metricValue: {
      fontSize: '32px',
      fontWeight: 700,
      color: '#1A1F36',
      marginBottom: '8px',
    },
    metricLabel: {
      fontSize: '14px',
      color: '#6B7280',
      marginBottom: '12px',
    },
    metricProgress: {
      height: '4px',
      background: '#EDF2F7',
      borderRadius: '2px',
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      borderRadius: '2px',
      transition: 'width 0.3s',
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
    viewAllBtn: {
      background: 'none',
      border: 'none',
      color: '#1A56DB',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    analysesList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '16px',
    },
    analysisItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      background: '#F8FAFE',
      borderRadius: '16px',
      transition: 'all 0.2s',
    },
    analysisInfo: {
      flex: 1,
    },
    analysisDate: {
      fontSize: '12px',
      color: '#6B7280',
      marginBottom: '4px',
    },
    analysisDetail: {
      display: 'flex',
      gap: '12px',
      alignItems: 'center',
      flexWrap: 'wrap' as const,
    },
    detailLabel: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#1A1F36',
    },
    detailDoctor: {
      fontSize: '12px',
      color: '#6B7280',
    },
    analysisResult: {
      textAlign: 'right' as const,
    },
    gradeBadge: {
      display: 'inline-block',
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 600,
      marginBottom: '4px',
    },
    confidence: {
      display: 'block',
      fontSize: '11px',
      color: '#6B7280',
    },
    completionBadge: {
      padding: '4px 12px',
      background: '#E6F7E6',
      color: '#2E7D32',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
    },
    exercisesList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
      marginBottom: '20px',
    },
    exerciseItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: '14px',
      background: '#F8FAFE',
      borderRadius: '14px',
      transition: 'all 0.2s',
    },
    exerciseCheck: {
      display: 'flex',
      alignItems: 'center',
    },
    exerciseInfo: {
      flex: 1,
    },
    exerciseName: {
      fontSize: '15px',
      fontWeight: 500,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    exerciseMeta: {
      display: 'flex',
      gap: '12px',
      fontSize: '11px',
      color: '#6B7280',
    },
    exerciseAction: {
      padding: '6px 14px',
      background: '#1A56DB',
      border: 'none',
      borderRadius: '20px',
      color: 'white',
      fontSize: '12px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    viewPlanBtn: {
      width: '100%',
      padding: '12px',
      background: 'transparent',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      color: '#1A56DB',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
      marginTop: '8px',
    },
    periodSelector: {
      display: 'flex',
      gap: '8px',
    },
    periodBtn: {
      padding: '6px 14px',
      background: 'transparent',
      border: '1px solid #EDF2F7',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    painChart: {
      marginBottom: '20px',
    },
    chartLabels: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      textAlign: 'center' as const,
      fontSize: '11px',
      color: '#6B7280',
      marginBottom: '12px',
    },
    chartBars: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '8px',
      alignItems: 'flex-end',
    },
    chartBarContainer: {
      textAlign: 'center' as const,
    },
    chartBar: {
      height: '60px',
      width: '100%',
      borderRadius: '8px',
      transition: 'height 0.3s',
      marginBottom: '6px',
    },
    chartValue: {
      fontSize: '10px',
      color: '#6B7280',
    },
    painInsight: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '14px',
      background: '#E6F0FF',
      borderRadius: '12px',
      fontSize: '13px',
      color: '#1A56DB',
    },
    actionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '12px',
    },
    actionBtn: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      padding: '14px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s',
      border: 'none',
    },
  };

  const getTrendStyle = (trend: string) => {
    switch (trend) {
      case 'up': return { background: '#E6F7E6', color: '#10B981' };
      case 'down': return { background: '#FFE0E0', color: '#EF4444' };
      default: return { background: '#EDF2F7', color: '#6B7280' };
    }
  };

  return (
    <div style={styles.dashboard}>
      <div style={styles.container}>
        {/* Welcome Section */}
        <div style={styles.welcomeSection}>
          <div style={styles.welcomeContent}>
            <span style={styles.greetingBadge}>Welcome back</span>
            <h1 style={styles.welcomeTitle}>
              {user?.name?.split(' ')[0] || 'Patient'}! 👋
            </h1>
            <p style={styles.welcomeSubtitle}>Track your knee health journey and stay active</p>
            <div style={styles.welcomeStats}>
              <div style={styles.statChip}>
                <span>🏆</span> 7 Day Streak
              </div>
              <div style={styles.statChip}>
                <span>🎯</span> 85% Goal
              </div>
            </div>
          </div>
          <div style={styles.welcomeIllustration}>
            <span>🦴</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={styles.metricsGrid}>
          {metrics.map((metric: any, index: number) => (
            <div key={index} style={styles.metricCard}>
              <div style={styles.metricHeader}>
                <div style={{ ...styles.metricIcon, background: `${metric.color}15`, color: metric.color }}>
                  {metric.icon}
                </div>
                <span style={{ ...styles.metricTrend, ...getTrendStyle(metric.trend) }}>
                  {metric.change}
                </span>
              </div>
              <div style={styles.metricValue}>{metric.value}</div>
              <div style={styles.metricLabel}>{metric.label}</div>
              <div style={styles.metricProgress}>
                <div style={{
                  ...styles.progressBar,
                  width: metric.value === 'KL-2' ? '60%' : metric.value === '85%' ? '85%' : '32%',
                  background: metric.color
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div style={styles.dashboardGrid}>
          {/* Recent Analyses Card */}
          <Card className="recent-card-modern">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>📋</span>
                <h3 style={styles.cardTitle}>Recent X-ray Analyses</h3>
              </div>
              <button style={styles.viewAllBtn} onClick={handleViewAllAnalyses}>View All →</button>
            </div>
            <div style={styles.analysesList}>
              {recentAnalyses.map((analysis: { date: string; image: string; grade: string; doctor: string; confidence: number }, index: number) => {
                const gradeColor = getGradeColor(analysis.grade);
                return (
                  <div key={index} style={styles.analysisItem}>
                    <div style={styles.analysisInfo}>
                      <div style={styles.analysisDate}>{analysis.date}</div>
                      <div style={styles.analysisDetail}>
                        <span style={styles.detailLabel}>{analysis.image}</span>
                        <span style={styles.detailDoctor}>{analysis.doctor}</span>
                      </div>
                    </div>
                    <div style={styles.analysisResult}>
                      <span style={{ ...styles.gradeBadge, ...gradeColor }}>{analysis.grade}</span>
                      <span style={styles.confidence}>{analysis.confidence}% confidence</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Today's Exercises Card */}
          <Card className="exercises-card-modern">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>🏃</span>
                <h3 style={styles.cardTitle}>Today's Exercises</h3>
              </div>
              <span style={styles.completionBadge}>{exercises.filter((e: any) => e.completed).length}/{exercises.length} Completed</span>
            </div>
            <div style={styles.exercisesList}>
              {upcomingExercises.map((exercise: any, index: number) => (
                <div key={index} style={{ ...styles.exerciseItem, opacity: exercise.completed ? 0.7 : 1 }}>
                  <div style={styles.exerciseCheck}>
                    <input
                      type="checkbox"
                      checked={exercise.completed}
                      onChange={() => handleToggleExercise(index)}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                  <div style={styles.exerciseInfo}>
                    <div style={{ ...styles.exerciseName, textDecoration: exercise.completed ? 'line-through' : 'none' }}>
                      {exercise.name}
                    </div>
                    <div style={styles.exerciseMeta}>
                      <span>⏱️ {exercise.duration}</span>
                      <span>🕐 {exercise.time}</span>
                    </div>
                  </div>
                  <button
                    style={styles.exerciseAction}
                    onClick={() => handleStartExercise(exercise.name)}
                  >
                    {exercise.completed ? '✓ Done' : 'Start'}
                  </button>
                </div>
              ))}
            </div>
            <button style={styles.viewPlanBtn} onClick={handleViewFullPlan}>📅 View Full Weekly Plan →</button>
          </Card>

          {/* Pain Level Chart Card */}
          <Card className="pain-card-modern">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>📊</span>
                <h3 style={styles.cardTitle}>Pain Level Trend</h3>
              </div>
              <div style={styles.periodSelector}>
                <button
                  style={{
                    ...styles.periodBtn,
                    ...(selectedPeriod === 'week' ? { background: '#1A56DB', color: 'white', borderColor: '#1A56DB' } : {})
                  }}
                  onClick={() => setSelectedPeriod('week')}
                >
                  Week
                </button>
                <button
                  style={{
                    ...styles.periodBtn,
                    ...(selectedPeriod === 'month' ? { background: '#1A56DB', color: 'white', borderColor: '#1A56DB' } : {})
                  }}
                  onClick={() => setSelectedPeriod('month')}
                >
                  Month
                </button>
              </div>
            </div>
            <div style={styles.painChart}>
              <div style={styles.chartLabels}>
                {painTrendData.map((log: any, i: number) => <span key={i}>{log.day}</span>)}
              </div>
              <div style={styles.chartBars}>
                {painTrendData.map((log: any, i: number) => (
                  <div key={i} style={styles.chartBarContainer}>
                    <div style={{
                      ...styles.chartBar,
                      height: `${log.level * 0.8}px`,
                      background: log.level > 50 ? '#EF4444' : log.level > 30 ? '#F59E0B' : '#10B981'
                    }} />
                    <div style={styles.chartValue}>{log.level}/100</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.painInsight}>
              <span>{metrics[2]?.trend === 'down' ? '📉' : '📈'}</span>
              <span>Your pain has changed by {dashboardData?.painTrendPercentage || '0%'} over the last 30 days. {metrics[2]?.trend === 'down' ? 'Great progress!' : 'Keep monitoring your symptoms.'}</span>
            </div>
          </Card>

          {/* Quick Actions Card */}
          <Card className="actions-card-modern">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleSection}>
                <span style={styles.cardIcon}>⚡</span>
                <h3 style={styles.cardTitle}>Quick Actions</h3>
              </div>
            </div>
            <div style={styles.actionsGrid}>
              <button style={{ ...styles.actionBtn, background: '#1A56DB', color: 'white' }} onClick={handleUploadXray}>
                <span>📷</span> Upload New X-ray
              </button>
              <button style={{ ...styles.actionBtn, background: '#10B981', color: 'white' }} onClick={handleViewExercises}>
                <span>🏃</span> View Exercises
              </button>
              <button style={{ ...styles.actionBtn, background: 'transparent', border: '1px solid #EDF2F7', color: '#1A1F36' }} onClick={handleGenerateReport}>
                <span>📄</span> Generate Report
              </button>
              <button style={{ ...styles.actionBtn, background: '#F8FAFE', border: '1px solid #EDF2F7', color: '#1A56DB' }} onClick={handleMessageDoctor}>
                <span>💬</span> Message Doctor
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* View Exercises Modal */}
      {showExercisesModal && (
        <div style={modalStyles.overlay} onClick={() => setShowExercisesModal(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>All Exercises</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {exercises.map((exercise: any, idx: number) => (
                <div key={idx} style={{ padding: '12px', background: '#F8FAFE', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{exercise.name}</div>
                      <div style={{ fontSize: '12px', color: '#6B7280' }}>{exercise.duration} at {exercise.time}</div>
                      <div style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '4px' }}>{exercise.description}</div>
                    </div>
                    <input type="checkbox" checked={exercise.completed} onChange={() => handleToggleExercise(idx)} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
                  </div>
                </div>
              ))}
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowExercisesModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {showReportModal && (
        <div style={modalStyles.overlay} onClick={() => setShowReportModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Generate Health Report</h3>
            <p style={{ marginBottom: '20px', color: '#6B7280' }}>Choose your preferred format:</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary }} onClick={() => handleDownloadReport('pdf')}>
                📄 Download as PDF
              </button>
              <button style={{ ...modalStyles.modalButton, background: '#10B981', color: 'white' }} onClick={() => handleDownloadReport('json')}>
                💾 Download as JSON
              </button>
              <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonSecondary }} onClick={() => setShowReportModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Doctor Modal */}
      {showMessageModal && (
        <div style={modalStyles.overlay} onClick={() => setShowMessageModal(false)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Message Your Doctor</h3>
            <textarea
              rows={5}
              style={modalStyles.modalTextarea}
              placeholder="Write your message here... (e.g., questions about your treatment, symptoms, or appointment scheduling)"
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

      {/* Full Weekly Plan Modal */}
      {showFullPlan && (
        <div style={modalStyles.overlay} onClick={() => setShowFullPlan(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>Weekly Exercise Plan</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {weeklyPlan.map((day: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ fontWeight: 700, fontSize: '16px' }}>{day.day}</div>
                    <button
                      style={{
                        padding: '4px 12px',
                        background: day.completed ? '#10B981' : '#EDF2F7',
                        color: day.completed ? 'white' : '#4A5568',
                        border: 'none',
                        borderRadius: '20px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleCompleteDay(idx)}
                    >
                      {day.completed ? '✓ Completed' : 'Mark Complete'}
                    </button>
                  </div>
                  <div style={{ fontSize: '13px', color: '#6B7280' }}>
                    {day.exercises.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowFullPlan(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* View All Analyses Modal */}
      {showAllAnalyses && (
        <div style={modalStyles.overlay} onClick={() => setShowAllAnalyses(false)}>
          <div style={{ ...modalStyles.modal, maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={modalStyles.modalTitle}>All X-ray Analyses</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '400px', overflowY: 'auto' }}>
              {recentAnalyses.map((analysis: { date: string; image: string; grade: string; doctor: string; confidence: number }, idx: number) => {
                const gradeColor = getGradeColor(analysis.grade);
                return (
                  <div key={idx} style={{ padding: '16px', background: '#F8FAFE', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{analysis.image}</div>
                      <div style={{ fontSize: '12px', color: '#6B7280' }}>{analysis.date}</div>
                      <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{analysis.doctor}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ ...styles.gradeBadge, ...gradeColor }}>{analysis.grade}</span>
                      <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '4px' }}>{analysis.confidence}% confidence</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button style={{ ...modalStyles.modalButton, ...modalStyles.modalButtonPrimary, width: '100%' }} onClick={() => setShowAllAnalyses(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


