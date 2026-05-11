export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const HelpSupport: React.FC = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('getting-started');
  const [showContactForm, setShowContactForm] = useState(false);
  const [ticketStatus, setTicketStatus] = useState('');
  
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const faqCategories = [
    { id: 'getting-started', name: 'Getting Started', icon: '🚀' },
    { id: 'account', name: 'Account & Billing', icon: '👤' },
    { id: 'features', name: 'Features & Usage', icon: '⚙️' },
    { id: 'technical', name: 'Technical Support', icon: '🔧' },
  ];

  const faqs: Record<string, { q: string; a: string }[]> = {
    'getting-started': [
      { q: 'How do I create an account?', a: 'Click the "Get Started" button on the homepage, fill in your details, and verify your email address to create an account.' },
      { q: 'What are the system requirements?', a: 'OsteoX works on any modern web browser (Chrome, Firefox, Safari, Edge). No additional software installation required.' },
      { q: 'How do I upload my first X-ray?', a: 'Navigate to the Upload section from the sidebar, select your X-ray image file, and click "Upload". Our AI will analyze it within minutes.' },
      { q: 'Is my data secure?', a: 'Yes, we use enterprise-grade encryption for all data. OsteoX is HIPAA and GDPR compliant.' },
    ],
    'account': [
      { q: 'How do I reset my password?', a: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your inbox.' },
      { q: 'Can I change my account role?', a: 'Contact our support team to request a role change. Role changes require verification.' },
      { q: 'How do I delete my account?', a: 'Go to Settings > Account > Delete Account. Please note this action is irreversible.' },
      { q: 'Is there a free trial?', a: 'Yes, we offer a 14-day free trial with full access to all features.' },
    ],
    'features': [
      { q: 'How accurate is the AI diagnosis?', a: 'Our AI model achieves 94% accuracy in osteoarthritis detection, validated on multiple clinical datasets.' },
      { q: 'Can I generate synthetic X-rays?', a: 'Yes, researchers can generate synthetic knee X-rays using our GAN models for research purposes.' },
      { q: 'How do I generate a report?', a: 'Click "Generate Report" on your analysis results page. Reports can be downloaded as PDF.' },
      { q: 'What is KL grading?', a: 'Kellgren-Lawrence (KL) grading is a standardized system for classifying osteoarthritis severity from 0 to 4.' },
    ],
    'technical': [
      { q: 'Why is my upload failing?', a: 'Ensure your file is in DICOM, JPEG, or PNG format and under 50MB. Check your internet connection.' },
      { q: 'How long does analysis take?', a: 'Analysis typically completes within 2-5 minutes depending on image size and server load.' },
      { q: 'Can I integrate with my EMR system?', a: 'Yes, contact our sales team for API integration options and documentation.' },
      { q: 'What browsers are supported?', a: 'We support the latest versions of Chrome, Firefox, Safari, and Edge.' },
    ],
  };

  const handleSubmitTicket = () => {
    if (!contactData.name || !contactData.email || !contactData.message) {
      setTicketStatus('❌ Please fill in all required fields');
      setTimeout(() => setTicketStatus(''), 3000);
      return;
    }
    setTicketStatus('Submitting ticket...');
    setTimeout(() => {
      setTicketStatus('✅ Support ticket submitted! We\'ll respond within 24 hours.');
      setContactData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setTicketStatus('');
        setShowContactForm(false);
      }, 3000);
    }, 1500);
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
    // Quick Actions
    quickActionsGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '40px',
    },
    quickActionCard: {
      background: '#FFFFFF',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid #EDF2F7',
      textAlign: 'center' as const,
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    quickActionIcon: {
      fontSize: '40px',
      marginBottom: '12px',
    },
    quickActionTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    quickActionDesc: {
      fontSize: '12px',
      color: '#6B7280',
    },
    // Main Content
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '280px 1fr',
      gap: '32px',
    },
    // Sidebar
    sidebar: {
      background: '#FFFFFF',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      padding: '20px',
      height: 'fit-content',
    },
    categoryTitle: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#6B7280',
      marginBottom: '16px',
      textTransform: 'uppercase' as const,
    },
    categoryList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px',
    },
    categoryBtn: {
      padding: '12px 16px',
      background: 'none',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
      textAlign: 'left' as const,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      transition: 'all 0.2s',
    },
    // FAQ Section
    faqSection: {
      background: '#FFFFFF',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      padding: '28px',
    },
    faqHeader: {
      marginBottom: '24px',
    },
    faqTitle: {
      fontSize: '20px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '8px',
    },
    faqSubtitle: {
      fontSize: '13px',
      color: '#6B7280',
    },
    faqList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px',
    },
    faqItem: {
      padding: '16px',
      background: '#F8FAFE',
      borderRadius: '16px',
    },
    faqQuestion: {
      fontSize: '15px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    faqAnswer: {
      fontSize: '13px',
      color: '#6B7280',
      lineHeight: 1.6,
      paddingLeft: '24px',
    },
    // Contact Section
    contactCard: {
      marginTop: '32px',
      background: '#FFFFFF',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      padding: '28px',
    },
    contactHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap' as const,
      gap: '16px',
    },
    contactTitle: {
      fontSize: '18px',
      fontWeight: 600,
      color: '#1A1F36',
    },
    contactBtn: {
      padding: '10px 24px',
      background: '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    contactInfo: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: '20px',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px',
      background: '#F8FAFE',
      borderRadius: '16px',
    },
    contactItemIcon: {
      fontSize: '24px',
    },
    contactItemContent: {
      flex: 1,
    },
    contactItemLabel: {
      fontSize: '11px',
      color: '#6B7280',
    },
    contactItemValue: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#1A1F36',
    },
    // Modal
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
      maxWidth: '500px',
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
      fontFamily: 'inherit',
    },
    modalTextarea: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #EDF2F7',
      borderRadius: '12px',
      fontSize: '14px',
      marginBottom: '16px',
      fontFamily: 'inherit',
      resize: 'vertical' as const,
    },
    modalButtons: {
      display: 'flex',
      gap: '12px',
    },
    statusMessage: {
      marginTop: '16px',
      padding: '12px',
      borderRadius: '10px',
      fontSize: '13px',
      textAlign: 'center' as const,
    },
  };

  const currentFaqs = faqs[selectedCategory] || faqs['getting-started'];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Help & Support</h1>
          <p style={styles.headerSubtitle}>Find answers, get help, and contact our support team</p>
        </div>

        {/* Quick Actions */}
        <div style={styles.quickActionsGrid}>
          <div style={styles.quickActionCard} onClick={() => window.open('https://docs.osteox.com', '_blank')}>
            <div style={styles.quickActionIcon}>📚</div>
            <div style={styles.quickActionTitle}>Documentation</div>
            <div style={styles.quickActionDesc}>Read our detailed guides</div>
          </div>
          <div style={styles.quickActionCard} onClick={() => setShowContactForm(true)}>
            <div style={styles.quickActionIcon}>🎫</div>
            <div style={styles.quickActionTitle}>Submit Ticket</div>
            <div style={styles.quickActionDesc}>Get help from support</div>
          </div>
          <div style={styles.quickActionCard} onClick={() => window.open('https://community.osteox.com', '_blank')}>
            <div style={styles.quickActionIcon}>💬</div>
            <div style={styles.quickActionTitle}>Community</div>
            <div style={styles.quickActionDesc}>Join our forum</div>
          </div>
          <div style={styles.quickActionCard} onClick={() => window.open('https://status.osteox.com', '_blank')}>
            <div style={styles.quickActionIcon}>📊</div>
            <div style={styles.quickActionTitle}>System Status</div>
            <div style={styles.quickActionDesc}>Check service health</div>
          </div>
        </div>

        <div style={styles.contentGrid}>
          {/* Sidebar Categories */}
          <div style={styles.sidebar}>
            <div style={styles.categoryTitle}>Categories</div>
            <div style={styles.categoryList}>
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  style={{
                    ...styles.categoryBtn,
                    ...(selectedCategory === cat.id ? { background: '#E6F0FF', color: '#1A56DB' } : { color: '#4A5568' }),
                  }}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div style={styles.faqSection}>
            <div style={styles.faqHeader}>
              <h3 style={styles.faqTitle}>Frequently Asked Questions</h3>
              <p style={styles.faqSubtitle}>
                {faqCategories.find(c => c.id === selectedCategory)?.name} - Quick answers to common questions
              </p>
            </div>
            <div style={styles.faqList}>
              {currentFaqs.map((faq, idx) => (
                <div key={idx} style={styles.faqItem}>
                  <div style={styles.faqQuestion}>
                    <span>❓</span> {faq.q}
                  </div>
                  <div style={styles.faqAnswer}>
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div style={styles.contactCard}>
          <div style={styles.contactHeader}>
            <h3 style={styles.contactTitle}>Still need help?</h3>
            <button style={styles.contactBtn} onClick={() => setShowContactForm(true)}>
              Contact Support →
            </button>
          </div>
          <div style={styles.contactInfo}>
            <div style={styles.contactItem}>
              <div style={styles.contactItemIcon}>📧</div>
              <div style={styles.contactItemContent}>
                <div style={styles.contactItemLabel}>Email Support</div>
                <div style={styles.contactItemValue}>support@osteox.com</div>
              </div>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactItemIcon}>📞</div>
              <div style={styles.contactItemContent}>
                <div style={styles.contactItemLabel}>Phone Support</div>
                <div style={styles.contactItemValue}>+92 42 9902 1234</div>
              </div>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactItemIcon}>⏰</div>
              <div style={styles.contactItemContent}>
                <div style={styles.contactItemLabel}>Hours</div>
                <div style={styles.contactItemValue}>Mon-Fri, 9am-5pm</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div style={styles.modalOverlay} onClick={() => setShowContactForm(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>Submit Support Ticket</h3>
            <input
              type="text"
              style={styles.modalInput}
              placeholder="Your Name *"
              value={contactData.name}
              onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
            />
            <input
              type="email"
              style={styles.modalInput}
              placeholder="Your Email *"
              value={contactData.email}
              onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
            />
            <input
              type="text"
              style={styles.modalInput}
              placeholder="Subject"
              value={contactData.subject}
              onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
            />
            <textarea
              rows={4}
              style={styles.modalTextarea}
              placeholder="Describe your issue *"
              value={contactData.message}
              onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
            />
            <div style={styles.modalButtons}>
              <button style={{ ...styles.contactBtn, flex: 1 }} onClick={handleSubmitTicket}>
                Submit Ticket
              </button>
              <button style={{ ...styles.contactBtn, background: '#EDF2F7', color: '#4A5568', flex: 1 }} onClick={() => setShowContactForm(false)}>
                Cancel
              </button>
            </div>
            {ticketStatus && (
              <div style={{ ...styles.statusMessage, background: ticketStatus.includes('✅') ? '#E6F7E6' : '#FFE0E0', color: ticketStatus.includes('✅') ? '#10B981' : '#EF4444' }}>
                {ticketStatus}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};