export { };

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Homepage.css';
import kneeXrayImage from '../assets/img2.webp';

// SVG Icons (same as before - keeping them short for brevity)
const LogoIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="url(#logoGradient)" />
    <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="16" r="2" fill="white" />
    <defs>
      <linearGradient id="logoGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1A56DB" />
        <stop offset="1" stopColor="#1A3A6B" />
      </linearGradient>
    </defs>
  </svg>
);

const SyntheticIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <rect x="14" y="14" width="28" height="28" rx="6" stroke="#1A56DB" strokeWidth="2" fill="none" />
    <path d="M20 24L26 30L32 24L38 30" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="26" cy="27" r="2" fill="#1A56DB" />
    <circle cx="32" cy="27" r="2" fill="#1A56DB" />
    <circle cx="20" cy="30" r="1.5" fill="#1A56DB" opacity="0.5" />
    <circle cx="38" cy="30" r="1.5" fill="#1A56DB" opacity="0.5" />
  </svg>
);

const KLGradeIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M16 28H40" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 16V40" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" />
    <circle cx="28" cy="28" r="12" stroke="#1A56DB" strokeWidth="2" />
    <text x="28" y="34" textAnchor="middle" fontSize="14" fill="#1A56DB" fontWeight="bold">KL</text>
  </svg>
);

const QualityIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M16 34L24 24L32 30L40 20" stroke="#1A56DB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="16" cy="34" r="3" fill="#1A56DB" />
    <circle cx="24" cy="24" r="3" fill="#1A56DB" />
    <circle cx="32" cy="30" r="3" fill="#1A56DB" />
    <circle cx="40" cy="20" r="3" fill="#1A56DB" />
  </svg>
);

const ExerciseIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M28 14L32 24L42 26L34 32L36 42L28 36L20 42L22 32L14 26L24 24L28 14Z" fill="#1A56DB" opacity="0.8" />
  </svg>
);

const ReportsIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M18 16H38V40H18V16Z" stroke="#1A56DB" strokeWidth="2" fill="none" />
    <path d="M24 22H32" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" />
    <path d="M24 28H34" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" />
    <path d="M24 34H30" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SecurityIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M28 12L38 18V26C38 34 34 40 28 42C22 40 18 34 18 26V18L28 12Z" stroke="#1A56DB" strokeWidth="2" fill="none" />
    <path d="M28 26V32" stroke="#1A56DB" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="28" cy="22" r="2" fill="#1A56DB" />
  </svg>
);

const ArrowRightIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.75 9H14.25M14.25 9L10.5 5.25M14.25 9L10.5 12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9L7.5 13.5L15 4.5" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ResearchIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#E6F0FF" />
    <path d="M18 22L28 32L38 22" stroke="#1A56DB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="18" cy="22" r="3" fill="#1A56DB" />
    <circle cx="28" cy="32" r="3" fill="#1A56DB" />
    <circle cx="38" cy="22" r="3" fill="#1A56DB" />
  </svg>
);

const PlayIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#1A56DB" opacity="0.9" />
    <path d="M10 8L16 12L10 16V8Z" fill="white" />
  </svg>
);

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isAuthenticated && location.state?.from === 'login') {
      // If user just logged in and was trying to access exercises
      const klGrade = location.state?.klGrade;
      if (klGrade) {
        navigate('/exercises', { state: { klGrade } });
      }
    } else if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate, location]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // NEW: Handle exercise button click - redirect to login if not authenticated
  const handleExerciseClick = (klGrade: number) => {
    if (isAuthenticated) {
      navigate('/exercises', { state: { klGrade } });
    } else {
      // Redirect to login page with exercise info
      navigate('/login', { 
        state: { 
          from: 'exercises', 
          klGrade, 
          message: 'Please login to view exercise videos for KL Grade ' + klGrade 
        } 
      });
    }
  };

  const features = [
    {
      icon: <SyntheticIcon />,
      title: "Synthetic X-ray Generation",
      description: "High-fidelity knee X-rays using GANs for data augmentation and research.",
      color: "#1A56DB"
    },
    {
      icon: <KLGradeIcon />,
      title: "KL-grade Classification",
      description: "Automated Kellgren-Lawrence scoring with confidence intervals.",
      color: "#1A56DB"
    },
    {
      icon: <QualityIcon />,
      title: "Quality Metrics",
      description: "FID and SSIM scores for every synthetic image generated.",
      color: "#1A56DB"
    },
    {
      icon: <ExerciseIcon />,
      title: "Exercise Planning",
      description: "Personalised plans based on OA severity and patient history.",
      color: "#1A56DB"
    },
    {
      icon: <ReportsIcon />,
      title: "Clinical Reports",
      description: "Downloadable PDF reports for patient records and consultations.",
      color: "#1A56DB"
    },
    {
      icon: <SecurityIcon />,
      title: "HIPAA / GDPR Ready",
      description: "Enterprise-grade encryption and audit logging.",
      color: "#1A56DB"
    }
  ];

  const klGrades = [
    {
      grade: 1,
      title: "Mild Osteoarthritis",
      description: "Doubtful narrowing of joint space with possible osteophyte formation",
      videoCount: 6,
      duration: "15-20 min",
      exercises: ["Range of Motion", "Gentle Stretching", "Walking"],
      color: "#10B981",
      bgLight: "#D1FAE5"
    },
    {
      grade: 2,
      title: "Moderate Osteoarthritis",
      description: "Minimal joint space narrowing with definite osteophytes",
      videoCount: 8,
      duration: "20-25 min",
      exercises: ["Strengthening", "Balance Training", "Low-impact Cardio"],
      color: "#F59E0B",
      bgLight: "#FEF3C7"
    },
    {
      grade: 3,
      title: "Advanced Osteoarthritis",
      description: "Moderate joint space narrowing with multiple osteophytes",
      videoCount: 7,
      duration: "15-20 min",
      exercises: ["Seated Exercises", "Gentle Yoga", "Water Therapy"],
      color: "#EF4444",
      bgLight: "#FEE2E2"
    },
    {
      grade: 4,
      title: "Severe Osteoarthritis",
      description: "Severe joint space narrowing with large osteophytes",
      videoCount: 5,
      duration: "10-15 min",
      exercises: ["Bed Exercises", "Isometrics", "Assisted Movements"],
      color: "#7C3AED",
      bgLight: "#EDE9FE"
    }
  ];

  return (
    <div className="homepage">
      {/* Navigation */}
      <nav className="osteox-nav">
        <div className="nav-container">
          <div className="logo" onClick={() => scrollToSection('hero')}>
            <LogoIcon />
            <div className="logo-text">Osteo<span>X</span></div>
          </div>
          <div className="nav-links">
            <button className="nav-link" onClick={() => scrollToSection('features')}>Features</button>
            <button className="nav-link" onClick={() => scrollToSection('exercises')}>Exercises</button>
            <button className="nav-link" onClick={() => scrollToSection('research')}>Research</button>
            
            <button className="nav-link" onClick={() => navigate('/about')}>About</button>
            <button className="nav-link" onClick={() => navigate('/contact')}>Contact</button>
          </div>
          <div className="auth-buttons">
            <button className="btn-login" onClick={() => navigate('/login')}>Sign in</button>
            <button className="btn-signup" onClick={() => navigate('/register')}>Get started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="osteox-container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">Medical imaging · AI · Research</div>
              <h1 className="hero-title">
                Detect osteoarthritis <span className="hero-title-highlight">with precision</span> AI
              </h1>
              <p className="hero-description">
                OsteoX combines GAN-generated synthetic X-rays and deep learning to support
                faster, more reliable KL-grade classification for clinicians and researchers.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => navigate('/register')}>
                  Start free trial
                </button>
                <button className="btn-secondary" onClick={() => scrollToSection('features')}>
                  See how it works <ArrowRightIcon />
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">10k+</span>
                  <span className="stat-label">X-rays analyzed</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">94%</span>
                  <span className="stat-label">Reported accuracy</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Clinical users</span>
                </div>
              </div>
            </div>

            <div className="hero-image">
              <img src={kneeXrayImage} alt="Knee X-ray" className="hero-xray-image" />
              <div className="ai-badge"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="osteox-container">
          <div className="section-header">
            <div className="section-badge">Platform capabilities</div>
            <h2 className="section-title">Designed for clinical workflow</h2>
            <p className="section-subtitle">Built with input from radiologists and orthopaedic specialists</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-link">
                  <span>Learn more</span>
                  <ArrowRightIcon />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXERCISE VIDEOS SECTION */}
      <section id="exercises" className="exercise-videos-section">
        <div className="osteox-container">
          <div className="section-header">
            <div className="section-badge">Guided Exercise Programs</div>
            <h2 className="section-title">Exercise videos by KL grade</h2>
            <p className="section-subtitle">Personalized exercise plans based on your osteoarthritis severity level</p>
          </div>
          
          <div className="kl-grade-grid">
            {klGrades.map((kl) => (
              <div className="kl-grade-card" key={kl.grade}>
                <div className="kl-badge" style={{ background: kl.bgLight, color: kl.color }}>
                  KL Grade {kl.grade}
                </div>
                <h3>{kl.title}</h3>
                <p className="kl-description">{kl.description}</p>
                
                <div className="exercise-stats">
                  <div className="stat">
                    <span className="stat-value">{kl.videoCount}</span>
                    <span className="stat-label-sm">Videos</span>
                  </div>
                  <div className="stat-divider-sm"></div>
                  <div className="stat">
                    <span className="stat-value">{kl.duration}</span>
                    <span className="stat-label-sm">Duration</span>
                  </div>
                </div>

                <div className="exercise-preview">
                  <div className="video-thumbnail" style={{ background: `linear-gradient(135deg, ${kl.color}, ${kl.color}cc)` }}>
                    <PlayIcon />
                  </div>
                  <div className="exercise-list">
                    {kl.exercises.map((ex, idx) => (
                      <span key={idx} className="exercise-tag">{ex}</span>
                    ))}
                  </div>
                </div>

                {/* UPDATED BUTTON with handleExerciseClick */}
                <button 
                  className="kl-exercise-btn" 
                  style={{ borderColor: kl.color, color: kl.color }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = kl.color;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = kl.color;
                  }}
                  onClick={() => handleExerciseClick(kl.grade)}
                >
                  View exercises
                  <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>

          <div className="exercise-note">
            <p>⚠️ Always consult your physician before starting any exercise program</p>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="research-section">
        <div className="osteox-container">
          <div className="research-grid">
            <div className="research-content">
              <div className="section-badge">Peer-reviewed research</div>
              <h2 className="research-title">Clinically validated AI</h2>
              <p className="research-text">
                Our GAN-based approach for osteoarthritis detection has been evaluated on
                multiple public and private datasets. The system demonstrates consistent
                performance across different imaging protocols and patient demographics.
              </p>
              <ul className="research-metrics">
                <li className="research-metric-item">
                  <CheckIcon /> AUC-ROC: 0.96 for moderate/severe OA
                </li>
                <li className="research-metric-item">
                  <CheckIcon /> Published in collaboration with university hospitals
                </li>
                <li className="research-metric-item">
                  <CheckIcon /> Ongoing prospective validation study
                </li>
              </ul>
            </div>
            <div className="research-card">
              <ResearchIcon />
              <p className="research-card-quote">
                “OsteoX shows promise as a decision-support tool for early osteoarthritis detection.”<br />
                <strong>— Journal of Medical AI, 2024</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="osteox-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to improve OA diagnosis?</h2>
            <p className="cta-description">Join research institutions and clinics using OsteoX.</p>
            <div className="cta-buttons">
              <button className="cta-btn-primary" onClick={() => navigate('/register')}>Start free trial</button>
              <button className="cta-btn-secondary" onClick={() => navigate('/contact')}>Talk to our team</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="osteox-footer">
        <div className="osteox-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <LogoIcon />
                <div className="logo-text">Osteo<span>X</span></div>
              </div>
              <p className="footer-description">AI-powered osteoarthritis detection<br />for modern healthcare.</p>
            </div>
            <div>
              <h4 className="footer-links-title">Platform</h4>
              <a className="footer-link" onClick={() => scrollToSection('features')}>Features</a>
              <a className="footer-link" onClick={() => scrollToSection('research')}>Research</a>
              <a className="footer-link" onClick={() => scrollToSection('exercises')}>Exercises</a>
            </div>
            <div>
              <h4 className="footer-links-title">Company</h4>
              <a className="footer-link" onClick={() => navigate('/about')}>About</a>
              <a className="footer-link" onClick={() => navigate('/contact')}>Contact</a>
            </div>
            <div>
              <h4 className="footer-links-title">Legal</h4>
              <a className="footer-link">Privacy</a>
              <a className="footer-link">Terms</a>
              <a className="footer-link">Security</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 OsteoX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};