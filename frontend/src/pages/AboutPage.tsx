export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Professional design system matching HomePage and ContactPage
  const styles: Record<string, React.CSSProperties> = {
    // Navigation - consistent across all pages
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
    // Content
    content: {
      maxWidth: '900px',
      margin: '0 auto',
    },
    // Section cards
    section: {
      background: '#FFFFFF',
      borderRadius: '24px',
      padding: isMobile ? '28px' : '40px',
      marginBottom: '32px',
      border: '1px solid #EDF2F7',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
    },
    sectionH2: {
      fontSize: '24px',
      fontWeight: 700,
      marginBottom: '16px',
      color: '#1A1F36',
      letterSpacing: '-0.01em',
    },
    sectionP: {
      color: '#4A5568',
      lineHeight: 1.7,
      fontSize: '16px',
    },
    // Mission highlight
    missionHighlight: {
      background: '#F0F7FF',
      borderLeft: `4px solid #1A56DB`,
      padding: '24px 28px',
      borderRadius: '16px',
      marginTop: '20px',
    },
    missionText: {
      fontSize: '18px',
      lineHeight: 1.6,
      color: '#1A1F36',
      fontStyle: 'italic',
      margin: 0,
    },
    // Stats section
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: '24px',
      marginTop: '24px',
    },
    statCard: {
      textAlign: 'center' as const,
      padding: '20px',
      background: '#F8FAFE',
      borderRadius: '16px',
    },
    statNumber: {
      fontSize: '32px',
      fontWeight: 700,
      color: '#1A56DB',
      marginBottom: '8px',
    },
    statLabel: {
      fontSize: '13px',
      color: '#6B7280',
      fontWeight: 500,
    },
    // Team grid
    teamGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
      gap: '28px',
      marginTop: '28px',
    },
    teamCard: {
      textAlign: 'center' as const,
      padding: '24px 20px',
      background: '#F8FAFE',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      transition: 'transform 0.2s, box-shadow 0.2s',
    },
    teamAvatar: {
      fontSize: '56px',
      marginBottom: '16px',
    },
    teamH3: {
      fontSize: '18px',
      fontWeight: 600,
      marginBottom: '6px',
      color: '#1A1F36',
    },
    teamRole: {
      fontSize: '13px',
      color: '#1A56DB',
      fontWeight: 500,
      marginBottom: '8px',
    },
    teamP: {
      fontSize: '12px',
      color: '#6B7280',
      lineHeight: 1.4,
    },
    // Supervisor section
    supervisorCard: {
      textAlign: 'center' as const,
      padding: '32px',
      background: '#F8FAFE',
      borderRadius: '20px',
      border: '1px solid #EDF2F7',
      marginTop: '8px',
    },
    supervisorAvatar: {
      fontSize: '64px',
      marginBottom: '16px',
    },
    supervisorH3: {
      fontSize: '22px',
      fontWeight: 600,
      marginBottom: '6px',
      color: '#1A1F36',
    },
    supervisorTitle: {
      fontSize: '14px',
      color: '#1A56DB',
      fontWeight: 500,
      marginBottom: '8px',
    },
    supervisorDept: {
      fontSize: '13px',
      color: '#6B7280',
    },
    // Technology stack section
    techGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: '20px',
      marginTop: '24px',
    },
    techCard: {
      textAlign: 'center' as const,
      padding: '20px',
      background: '#F8FAFE',
      borderRadius: '16px',
    },
    techIcon: {
      fontSize: '32px',
      marginBottom: '12px',
    },
    techName: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#1A1F36',
      marginBottom: '4px',
    },
    techDesc: {
      fontSize: '11px',
      color: '#6B7280',
    },
    // Footer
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
      {/* Navigation - consistent across all pages */}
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
            <span style={styles.headerBadge}>Who we are</span>
            <h1 style={styles.headerH1}>About OsteoX</h1>
            <p style={styles.headerP}>
              Revolutionizing osteoarthritis detection with cutting-edge AI technology
            </p>
          </div>

          <div style={styles.content}>
            {/* Mission Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>Our mission</h2>
              <p style={styles.sectionP}>
                To make accurate osteoarthritis detection accessible to everyone by leveraging 
                cutting-edge AI technology. We aim to bridge the gap between medical imaging 
                research and practical clinical tools, empowering healthcare professionals 
                with reliable, data-driven insights.
              </p>
              <div style={styles.missionHighlight}>
                <p style={styles.missionText}>
                  "Democratizing access to AI-powered medical imaging for better patient outcomes."
                </p>
              </div>
            </div>

            {/* Stats Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>At a glance</h2>
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <div style={styles.statNumber}>10k+</div>
                  <div style={styles.statLabel}>X-rays analyzed</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statNumber}>94%</div>
                  <div style={styles.statLabel}>Accuracy rate</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statNumber}>500+</div>
                  <div style={styles.statLabel}>Clinical users</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statNumber}>4</div>
                  <div style={styles.statLabel}>Research publications</div>
                </div>
              </div>
            </div>

            {/* Story Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>Our story</h2>
              <p style={styles.sectionP}>
                OsteoX was born at the University of Engineering and Technology, Lahore, as a 
                final year project by a team of passionate computer science students. Recognizing 
                the critical challenges in medical imaging data scarcity and the need for 
                accessible diagnostic tools, we developed an innovative solution using 
                Generative Adversarial Networks (GANs) to create synthetic knee X-rays.
              </p>
              <p style={{ ...styles.sectionP, marginTop: '16px' }}>
                What started as an academic project has evolved into a platform with real-world 
                impact, helping clinicians and researchers detect osteoarthritis earlier and 
                more accurately. Today, OsteoX continues to push the boundaries of AI in 
                medical imaging.
              </p>
            </div>

            {/* Team Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>Meet the team</h2>
              <div style={styles.teamGrid}>
                <div style={styles.teamCard}>
                  <div style={styles.teamAvatar}>👨‍💻</div>
                  <h3 style={styles.teamH3}>M.Salman</h3>
                  <div style={styles.teamRole}>Frontend Developer</div>
                  <p style={styles.teamP}>UI/UX Design & React Architecture</p>
                </div>
                <div style={styles.teamCard}>
                  <div style={styles.teamAvatar}>🤖</div>
                  <h3 style={styles.teamH3}>Jaffer Hussain</h3>
                  <div style={styles.teamRole}>AI Engineer</div>
                  <p style={styles.teamP}>GAN Model Design & Implementation</p>
                </div>
                <div style={styles.teamCard}>
                  <div style={styles.teamAvatar}>⚙️</div>
                  <h3 style={styles.teamH3}>Sami Ullah</h3>
                  <div style={styles.teamRole}>Backend Developer</div>
                  <p style={styles.teamP}>CNN Classifier & API Development</p>
                </div>
                <div style={styles.teamCard}>
                  <div style={styles.teamAvatar}>📊</div>
                  <h3 style={styles.teamH3}>Hamid Ali</h3>
                  <div style={styles.teamRole}>Research Analyst</div>
                  <p style={styles.teamP}>Documentation & Clinical Validation</p>
                </div>
              </div>
            </div>

            {/* Supervisor Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>Academic supervision</h2>
              <div style={styles.supervisorCard}>
                <div style={styles.supervisorAvatar}>👩‍🏫</div>
                <h3 style={styles.supervisorH3}>Dr. Abqa Javed</h3>
                <div style={styles.supervisorTitle}>PhD, Assistant Professor</div>
                <p style={styles.supervisorDept}>Department of Computer Science, UET Lahore</p>
                <p style={{ ...styles.supervisorDept, marginTop: '8px' }}>
                  Specializing in Medical Imaging & Deep Learning
                </p>
              </div>
            </div>

            {/* Technology Stack Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionH2}>Technology stack</h2>
              <div style={styles.techGrid}>
                <div style={styles.techCard}>
                  <div style={styles.techIcon}>🐍</div>
                  <div style={styles.techName}>Python</div>
                  <div style={styles.techDesc}>TensorFlow, PyTorch</div>
                </div>
                <div style={styles.techCard}>
                  <div style={styles.techIcon}>⚛️</div>
                  <div style={styles.techName}>React</div>
                  <div style={styles.techDesc}>TypeScript, Tailwind</div>
                </div>
                <div style={styles.techCard}>
                  <div style={styles.techIcon}>🚀</div>
                  <div style={styles.techName}>FastAPI</div>
                  <div style={styles.techDesc}>RESTful APIs</div>
                </div>
                <div style={styles.techCard}>
                  <div style={styles.techIcon}>🐘</div>
                  <div style={styles.techName}>PostgreSQL</div>
                  <div style={styles.techDesc}>Data persistence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - consistent across all pages */}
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