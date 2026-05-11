import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/../contexts/AuthContext';
import { Button } from '../../components/common/Button/Button';
import { Input } from '../../components/common/Input/Input';
import { UserRole } from '../../types/auth.types';
import logoImg from '../../assets/img2.webp';
import './Auth.css';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Patient' as UserRole,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      await login(formData);
      // Navigate is handled in AuthContext or the useEffect in LoginPage
    } catch (error: any) {
      // Error is already handled by AuthContext via toast
      // We can also set it to form errors if we want, but toast is enough
    }
  };

  return (
    <div className="professional-auth-form login-form">
      <div className="form-header">
        <div className="brand-icon">
          <img 
            src={logoImg} 
            alt="OsteoX Logo" 
            style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
            }} 
          />
        </div>
        <h2>Welcome back</h2>
        <p>Sign in to your OsteoX account</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="input-group">
          <label>Email address</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@hospital.com"
            error={errors.email}
            required
            fullWidth
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-wrapper">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
              error={errors.password}
              required
              fullWidth
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 0 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="form-options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <a href="/forgot-password" className="forgot-link">Forgot password?</a>
        </div>

        <div className="role-section">
          <label className="role-label">Login as</label>
          <div className="role-cards">
            {(['Patient', 'Clinician', 'Researcher'] as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                className={`role-card ${formData.role === role ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, role })}
              >
                <span className="role-icon">
                  {role === 'Patient' && '👤'}
                  {role === 'Clinician' && '👩‍⚕️'}
                  {role === 'Researcher' && '🔬'}
                </span>
                <span className="role-name">{role}</span>
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" variant="primary" fullWidth loading={isLoading}>
          Sign in
        </Button>

        <div className="form-footer">
          <span>Don't have an account?</span>
          <a href="/register">Create account</a>
        </div>
      </form>

      <div className="demo-credentials">
        <p className="demo-title">Demo Credentials</p>
        <div className="demo-grid">
          <div className="demo-item">
            <span className="demo-role">Patient:</span>
            <code>patient@osteox.com / Patient@123</code>
          </div>
          <div className="demo-item">
            <span className="demo-role">Clinician:</span>
            <code>clinician@osteox.com / Clinician@123</code>
          </div>
          <div className="demo-item">
            <span className="demo-role">Researcher:</span>
            <code>researcher@osteox.com / Researcher@123</code>
          </div>
        </div>
      </div>
    </div>
  );
};