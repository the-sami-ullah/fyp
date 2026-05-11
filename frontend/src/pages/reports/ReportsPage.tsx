export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

export const ReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState('last30');
  const [reportType, setReportType] = useState('clinical');
  const [generating, setGenerating] = useState(false);
  const [reportData, setReportData] = useState<any>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const reports = [
    { id: '1', name: 'Clinical Summary Report', date: '2024-03-15', type: 'clinical', pages: 4, status: 'ready' },
    { id: '2', name: 'X-ray Analysis Report', date: '2024-03-10', type: 'analysis', pages: 2, status: 'ready' },
    { id: '3', name: 'Treatment Progress Report', date: '2024-03-05', type: 'progress', pages: 6, status: 'ready' },
    { id: '4', name: 'Monthly Health Summary', date: '2024-02-28', type: 'summary', pages: 8, status: 'ready' },
    { id: '5', name: 'AI Model Performance Report', date: '2024-02-20', type: 'technical', pages: 12, status: 'ready' },
  ];

  const handleGenerateReport = () => {
    toast('This feature will be coming soon!', { icon: '🚧' });
  };

  const handleDownloadReport = (format: string) => {
    toast('This feature will be coming soon!', { icon: '🚧' });
  };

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
    generateCard: {
      background: '#FFFFFF',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      padding: '28px',
      marginBottom: '32px',
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '20px',
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: '20px',
      marginBottom: '24px',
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
    select: {
      padding: '12px 16px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      backgroundColor: '#FFFFFF',
    },
    generateBtn: {
      padding: '14px 28px',
      background: '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: 600,
      cursor: 'pointer',
      width: '100%',
    },
    reportsList: {
      background: '#FFFFFF',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      overflow: 'hidden',
    },
    listHeader: {
      display: 'grid',
      gridTemplateColumns: '2fr 1.5fr 1fr 1fr 0.8fr',
      padding: '16px 20px',
      background: '#F8FAFE',
      borderBottom: '1px solid #EDF2F7',
      fontSize: '13px',
      fontWeight: 600,
      color: '#6B7280',
    },
    reportRow: {
      display: 'grid',
      gridTemplateColumns: '2fr 1.5fr 1fr 1fr 0.8fr',
      padding: '16px 20px',
      borderBottom: '1px solid #EDF2F7',
      alignItems: 'center',
      cursor: 'pointer',
      transition: 'background 0.2s',
    },
    reportName: {
      fontWeight: 500,
      color: '#1A1F36',
    },
    reportDate: {
      fontSize: '13px',
      color: '#6B7280',
    },
    reportType: {
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: 500,
      width: 'fit-content',
    },
    reportPages: {
      fontSize: '13px',
      color: '#6B7280',
    },
    downloadBtn: {
      padding: '6px 12px',
      background: '#10B981',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '12px',
      cursor: 'pointer',
    },
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'clinical': return { background: '#E6F0FF', color: '#1A56DB' };
      case 'analysis': return { background: '#E6F7E6', color: '#10B981' };
      case 'progress': return { background: '#FFF3E0', color: '#F59E0B' };
      case 'summary': return { background: '#F3E8FF', color: '#8B5CF6' };
      default: return { background: '#EDF2F7', color: '#6B7280' };
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Reports</h1>
          <p style={styles.headerSubtitle}>Generate and download clinical reports</p>
        </div>

        {/* Generate New Report Card */}
        <div style={styles.generateCard}>
          <h3 style={styles.cardTitle}>Generate New Report</h3>
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Report Type</label>
              <select 
                style={styles.select} 
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="clinical">Clinical Summary</option>
                <option value="analysis">X-ray Analysis</option>
                <option value="progress">Treatment Progress</option>
                <option value="summary">Monthly Health Summary</option>
                <option value="technical">Technical Report</option>
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Date Range</label>
              <select 
                style={styles.select}
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="last7">Last 7 days</option>
                <option value="last30">Last 30 days</option>
                <option value="last90">Last 90 days</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Format</label>
              <select style={styles.select}>
                <option>PDF</option>
                <option>JSON</option>
                <option>CSV</option>
              </select>
            </div>
          </div>
          <button style={styles.generateBtn} onClick={handleGenerateReport}>
            {generating ? 'Generating...' : 'Generate Report →'}
          </button>
        </div>

        {/* Recent Reports List */}
        <div style={styles.reportsList}>
          <div style={styles.listHeader}>
            <span>Report Name</span>
            <span>Date</span>
            <span>Type</span>
            <span>Pages</span>
            <span></span>
          </div>
          {reports.map((report) => (
            <div key={report.id} style={styles.reportRow}>
              <span style={styles.reportName}>{report.name}</span>
              <span style={styles.reportDate}>{report.date}</span>
              <span>
                <span style={{ ...styles.reportType, ...getTypeStyle(report.type) }}>
                  {report.type}
                </span>
              </span>
              <span style={styles.reportPages}>{report.pages} pages</span>
              <span>
                <button style={styles.downloadBtn} onClick={() => handleDownloadReport('pdf')}>
                  Download
                </button>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};