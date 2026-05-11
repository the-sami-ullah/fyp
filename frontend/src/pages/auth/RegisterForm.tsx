import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/common/Button/Button';
import { Input } from '../../components/common/Input/Input';
import { UserRole, RegisterRequest } from '../../types/auth.types';
import { validatePassword, getFieldError } from '../../utils/validators';
import logoImg from '../../assets/img2.webp';
import './Auth.css';

export const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState<RegisterRequest>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Patient',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    setPasswordStrength(strength);
    return strength;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setFormData({ ...formData, password: newPassword });
    checkPasswordStrength(newPassword);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    const nameError = getFieldError('name', formData.name);
    if (nameError) newErrors.name = nameError;
    
    const emailError = getFieldError('email', formData.email);
    if (emailError) newErrors.email = emailError;
    
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.errors[0];
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!acceptedTerms) {
      newErrors.terms = 'You must accept the Terms of Service';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    try {
      await register(formData);
      navigate('/login');
    } catch (error) {
      // Error handled by AuthContext
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 2) return '#EF4444';
    if (passwordStrength <= 3) return '#F59E0B';
    if (passwordStrength <= 4) return '#10B981';
    return '#10B981';
  };

  const getStrengthText = () => {
    if (passwordStrength <= 2) return 'Weak';
    if (passwordStrength <= 3) return 'Fair';
    if (passwordStrength <= 4) return 'Good';
    return 'Strong';
  };

  return (
    <div className="professional-auth-form register-form">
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
        <h2>Create an account</h2>
        <p>Join OsteoX for AI-powered OA detection</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="two-columns">
          <div className="input-group full-width">
            <label>Full name</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Dr. John Doe"
              error={errors.name}
              required
              fullWidth
            />
          </div>
        </div>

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
              onChange={handlePasswordChange}
              placeholder="Create a strong password"
              error={errors.password}
              required
              fullWidth
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          {formData.password && (
            <div className="password-strength">
              <div className="strength-bar">
                <div 
                  className="strength-fill" 
                  style={{ 
                    width: `${(passwordStrength / 5) * 100}%`, 
                    backgroundColor: getStrengthColor() 
                  }}
                />
              </div>
              <span className="strength-text" style={{ color: getStrengthColor() }}>
                {getStrengthText()} password
              </span>
            </div>
          )}
          <ul className="password-requirements">
            <li className={formData.password.length >= 12 ? 'met' : ''}>✓ At least 12 characters</li>
            <li className={/[A-Z]/.test(formData.password) ? 'met' : ''}>✓ One uppercase letter</li>
            <li className={/[a-z]/.test(formData.password) ? 'met' : ''}>✓ One lowercase letter</li>
            <li className={/[0-9]/.test(formData.password) ? 'met' : ''}>✓ One number</li>
            <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'met' : ''}>✓ One special character</li>
          </ul>
        </div>

        <div className="input-group">
          <label>Confirm password</label>
          <div className="password-wrapper">
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Confirm your password"
              error={errors.confirmPassword}
              required
              fullWidth
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>

        <div className="role-section">
          <label className="role-label">I am a</label>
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

        <label className="checkbox-label terms">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
          />
          <span>
            I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </span>
        </label>
        {errors.terms && <span className="error-message">{errors.terms}</span>}

        <Button type="submit" variant="primary" fullWidth loading={isLoading}>
          Create account
        </Button>

        <div className="form-footer">
          <span>Already have an account?</span>
          <a href="/login">Sign in</a>
        </div>
      </form>
    </div>
  );
};