import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoginForm } from '../auth/LoginForm';
import './AuthPages.css';

export const LoginPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle redirect after login
  useEffect(() => {
    if (isAuthenticated) {
      // Check if user was trying to access exercises before login
      if (location.state?.from === 'exercises') {
        const klGrade = location.state?.klGrade;
        if (klGrade) {
          navigate('/exercises', { state: { klGrade } });
        } else {
          navigate('/dashboard');
        }
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, navigate, location]);

  return (
    <div className="auth-page login-page">
      {/* Animated Background */}
      <div className="auth-bg">
        <div className="bg-gradient"></div>
        <div className="bg-grid"></div>
        <div className="bg-blur"></div>
        {/* Animated circles */}
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
      </div>

      {/* Medical-themed illustration overlay */}
      <div className="auth-illustration">
        <div className="illustration-content">
          <div className="xray-icon">
            <svg viewBox="0 0 100 100" fill="none">
              <rect x="20" y="30" width="60" height="40" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M35 45 L45 55 L55 45 L65 55" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="50" cy="50" r="3" fill="currentColor"/>
              <path d="M30 70 L70 70" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M30 75 L70 75" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
          <h2>AI-Powered<br/>Osteoarthritis Detection</h2>
          <p>Advanced GAN technology for<br/>accurate knee X-ray analysis</p>
          
          {/* Show message if coming from exercises */}
          {location.state?.message && (
            <div className="auth-message">
              <p>{location.state.message}</p>
            </div>
          )}
        </div>
      </div>

      {/* Login Form Container */}
      <div className={`auth-container ${isVisible ? 'visible' : ''}`}>
        <div className="auth-card-wrapper">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};