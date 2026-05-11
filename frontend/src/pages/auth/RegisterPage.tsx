import React, { useState, useEffect } from 'react';
import { RegisterForm } from '../auth/RegisterForm';
import './AuthPages.css';

export const RegisterPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="auth-page register-page">
      {/* Animated Background */}
      <div className="auth-bg">
        <div className="bg-gradient"></div>
        <div className="bg-grid"></div>
        <div className="bg-blur"></div>
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
      </div>

      {/* Medical-themed illustration overlay */}
      <div className="auth-illustration">
        <div className="illustration-content">
          <div className="medical-icons">
            <span className="icon">🦴</span>
            <span className="icon">🔬</span>
            <span className="icon">💊</span>
          </div>
          <h2>Join OsteoX<br/>Research Community</h2>
          <p>Get access to AI-powered diagnostics<br/>and synthetic data generation</p>
          <div className="stats">
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">X-rays Analyzed</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">94%</span>
              <span className="stat-label">Accuracy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Register Form Container */}
      <div className={`auth-container ${isVisible ? 'visible' : ''}`}>
        <div className="auth-card-wrapper">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};