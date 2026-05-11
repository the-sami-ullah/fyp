export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const ContactPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Professional design system matching HomePage
  const styles: Record<string, React.CSSProperties> = {
    // Navigation - consistent with HomePage
    nav: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      background: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(8px)',
      zIndex: 1000,
      borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
    },
    navContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '18px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap' as const,
      gap: '16px',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
    },
    logoIcon: {
      fontSize: '26px',
      fontWeight: 500,
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 600,
      letterSpacing: '-0.3px',
      color: '#1A1F36',
    },
    navLinks: {
      display: isMobile ? 'none' : 'flex',
      gap: '40px',
    },
    navButton: {
      background: 'none',
      border: 'none',
      fontSize: '15px',
      fontWeight: 500,
      color: '#4A5568',
      cursor: 'pointer',
      transition: 'color 0.2s',
      padding: '8px 0',
    },
    navButtons: {
      display: 'flex',
      gap: '12px',
    },
    btnLogin: {
      padding: '8px 20px',
      background: 'transparent',
      border: '1px solid #CBD5E0',
      borderRadius: '8px',
      color: '#2D3748',
      fontWeight: 500,
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    btnSignup: {
      padding: '8px 20px',
      background: '#1A1F36',
      border: 'none',
      borderRadius: '8px',
      color: 'white',
      fontWeight: 500,
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background 0.2s',
    },
    // Page layout
    page: {
      minHeight: '100vh',
      background: '#F8FAFE',
      paddingTop: '80px',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '40px 32px 80px',
    },
    // Header
    header: {
      textAlign: 'center' as const,
      marginBottom: '64px',
    },
    headerBadge: {
      display: 'inline-block',
      padding: '5px 12px',
      background: '#E6F0FF',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 500,
      letterSpacing: '0.3px',
      color: '#1A56DB',
      marginBottom: '20px',
    },
    headerH1: {
      fontSize: isMobile ? '36px' : '44px',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: '#1A1F36',
      marginBottom: '16px',
    },
    headerP: {
      fontSize: '18px',
      color: '#4A5568',
      maxWidth: '600px',
      margin: '0 auto',
    },
    // Grid layout
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1.5fr',
      gap: '48px',
    },
    // Contact info cards
    infoSection: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '24px',
    },
    infoCard: {
      background: '#FFFFFF',
      padding: '32px 28px',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      textAlign: 'center' as const,
    },
    infoIcon: {
      fontSize: '42px',
      marginBottom: '20px',
    },
    infoH3: {
      fontSize: '20px',
      fontWeight: 600,
      marginBottom: '12px',
      color: '#1A1F36',
    },
    infoP: {
      color: '#4A5568',
      lineHeight: 1.6,
      margin: '4px 0',
      fontSize: '15px',
    },
    infoSub: {
      fontSize: '13px',
      color: '#9CA3AF',
      marginTop: '8px',
    },
    // Form section
    formContainer: {
      background: '#FFFFFF',
      padding: isMobile ? '28px' : '40px',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
    },
    formTitle: {
      fontSize: '22px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '8px',
    },
    formSubtitle: {
      fontSize: '14px',
      color: '#6B7280',
      marginBottom: '28px',
      paddingBottom: '20px',
      borderBottom: '1px solid #EDF2F7',
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: '20px',
      marginBottom: '20px',
    },
    formGroup: {
      marginBottom: '24px',
    },
    label: {
      display: 'block',
      fontWeight: 500,
      fontSize: '14px',
      marginBottom: '8px',
      color: '#2D3748',
    },
    required: {
      color: '#E53E3E',
      marginLeft: '4px',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #E2E8F0',
      borderRadius: '10px',
      fontSize: '15px',
      transition: 'all 0.2s',
      boxSizing: 'border-box' as const,
      fontFamily: 'inherit',
      backgroundColor: '#FFFFFF',
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #E2E8F0',
      borderRadius: '10px',
      fontSize: '15px',
      fontFamily: 'inherit',
      resize: 'vertical' as const,
      boxSizing: 'border-box' as const,
      backgroundColor: '#FFFFFF',
    },
    submitBtn: {
      width: '100%',
      padding: '14px 28px',
      background: '#1A56DB',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '15px',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'background 0.2s',
      marginTop: '8px',
    },
    successMessage: {
      marginTop: '20px',
      padding: '14px',
      background: '#E6F7E6',
      color: '#2E7D32',
      borderRadius: '10px',
      textAlign: 'center' as const,
      fontSize: '14px',
      fontWeight: 500,
    },
    // Map section
    mapSection: {
      marginTop: '64px',
      background: '#FFFFFF',
      borderRadius: '24px',
      border: '1px solid #EDF2F7',
      overflow: 'hidden',
    },
    mapPlaceholder: {
      background: '#F1F5F9',
      padding: '48px',
      textAlign: 'center' as const,
    },
    mapText: {
      color: '#6B7280',
      fontSize: '14px',
    },
    // Footer - matching HomePage
    footer: {
      background: '#FFFFFF',
      borderTop: '1px solid #EDF2F7',
      padding: '60px 0 30px',
      marginTop: '0',
    },
    footerContent: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr 1fr 1fr',
      gap: '40px',
      marginBottom: '48px',
    },
    footerBrand: {
      textAlign: isMobile ? ('center' as const) : ('left' as const),
    },
    footerLogo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      justifyContent: isMobile ? 'center' : 'flex-start',
      marginBottom: '16px',
    },
    footerDesc: {
      fontSize: '14px',
      color: '#6B7280',
      lineHeight: 1.5,
    },
    footerLinks: {
      textAlign: isMobile ? ('center' as const) : ('left' as const),
    },
    footerLinkH4: {
      color: '#1A1F36',
      fontSize: '14px',
      fontWeight: 600,
      marginBottom: '20px',
    },
    footerLink: {
      display: 'block',
      color: '#6B7280',
      textDecoration: 'none',
      fontSize: '13px',
      marginBottom: '12px',
      cursor: 'pointer',
      transition: 'color 0.2s',
    },
    footerBottom: {
      textAlign: 'center' as const,
      paddingTop: '28px',
      borderTop: '1px solid #EDF2F7',
      fontSize: '12px',
      color: '#9CA3AF',
    },
  };

  return (
    <>
      {/* Navigation - identical to HomePage */}
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.logo} onClick={() => navigate('/')}>
            <span style={styles.logoIcon}>🦴</span>
            <span style={styles.logoText}>OsteoX</span>
          </div>
          <div style={styles.navLinks}>
            <button style={styles.navButton} onClick={() => navigate('/')}>Home</button>
            <button style={styles.navButton} onClick={() => navigate('/features')}>Features</button>
            <button style={styles.navButton} onClick={() => navigate('/about')}>About</button>
            <button style={styles.navButton} onClick={() => navigate('/contact')}>Contact</button>
          </div>
          <div style={styles.navButtons}>
            {!isAuthenticated ? (
              <>
                <button style={styles.btnLogin} onClick={() => navigate('/login')}>Sign in</button>
                <button style={styles.btnSignup} onClick={() => navigate('/register')}>Get started</button>
              </>
            ) : (
              <button style={styles.btnSignup} onClick={() => navigate('/dashboard')}>Dashboard</button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.header}>
            <span style={styles.headerBadge}>Get in touch</span>
            <h1 style={styles.headerH1}>Contact our team</h1>
            <p style={styles.headerP}>
              Have questions about OsteoX? We're here to help you with any inquiries.
            </p>
          </div>

          <div style={styles.grid}>
            {/* Contact Info Cards */}
            <div style={styles.infoSection}>
              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>📍</div>
                <h3 style={styles.infoH3}>Visit us</h3>
                <p style={styles.infoP}>Department of Computer Science</p>
                <p style={styles.infoP}>University of Engineering and Technology</p>
                <p style={styles.infoP}>Lahore, Pakistan</p>
              </div>

              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>📧</div>
                <h3 style={styles.infoH3}>Email us</h3>
                <p style={styles.infoP}>support@osteox.com</p>
                <p style={styles.infoP}>research@osteox.com</p>
                <p style={styles.infoSub}>Response within 24 hours</p>
              </div>

              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>📞</div>
                <h3 style={styles.infoH3}>Call us</h3>
                <p style={styles.infoP}>+92 42 9902 1234</p>
                <p style={styles.infoP}>+92 42 9902 5678</p>
                <p style={styles.infoSub}>Mon–Fri, 9:00 AM – 5:00 PM</p>
              </div>
            </div>

            {/* Contact Form */}
            <div style={styles.formContainer}>
              <h3 style={styles.formTitle}>Send us a message</h3>
              <p style={styles.formSubtitle}>Fill out the form and we'll get back to you shortly</p>

              <form onSubmit={handleSubmit}>
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      Full name <span style={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      Email address <span style={styles.required}>*</span>
                    </label>
                    <input
                      type="email"
                      style={styles.input}
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Subject <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    style={styles.input}
                    placeholder="How can we help you?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Message <span style={styles.required}>*</span>
                  </label>
                  <textarea
                    rows={5}
                    style={styles.textarea}
                    placeholder="Please provide details about your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" style={styles.submitBtn}>
                  Send message
                </button>

                {isSubmitted && (
                  <div style={styles.successMessage}>
                    ✓ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Location Map Section */}
          <div style={styles.mapSection}>
            <div style={styles.mapPlaceholder}>
              <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>🗺️</span>
              <p style={styles.mapText}>📍 UET Lahore Campus — Department of Computer Science</p>
              <p style={{ ...styles.mapText, fontSize: '12px', marginTop: '8px' }}>
                Interactive map integration available in production
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - identical to HomePage */}
      <footer style={styles.footer}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={styles.footerContent}>
            <div style={styles.footerBrand}>
              <div style={styles.footerLogo}>
                <span style={styles.logoIcon}>🦴</span>
                <span style={styles.logoText}>OsteoX</span>
              </div>
              <p style={styles.footerDesc}>
                AI-powered osteoarthritis detection<br />for modern healthcare.
              </p>
            </div>
            <div style={styles.footerLinks}>
              <h4 style={styles.footerLinkH4}>Platform</h4>
              <a style={styles.footerLink} onClick={() => navigate('/features')}>Features</a>
              <a style={styles.footerLink} onClick={() => navigate('/research')}>Research</a>
              <a style={styles.footerLink} onClick={() => navigate('/pricing')}>Pricing</a>
            </div>
            <div style={styles.footerLinks}>
              <h4 style={styles.footerLinkH4}>Company</h4>
              <a style={styles.footerLink} onClick={() => navigate('/about')}>About</a>
              <a style={styles.footerLink} onClick={() => navigate('/contact')}>Contact</a>
              <a style={styles.footerLink} onClick={() => navigate('/blog')}>Blog</a>
            </div>
            <div style={styles.footerLinks}>
              <h4 style={styles.footerLinkH4}>Legal</h4>
              <a style={styles.footerLink}>Privacy</a>
              <a style={styles.footerLink}>Terms</a>
              <a style={styles.footerLink}>Security</a>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>© 2025 OsteoX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};