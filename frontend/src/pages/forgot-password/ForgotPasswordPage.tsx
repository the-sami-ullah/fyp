export {};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const ForgotPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        
        // Simulate API call (mock functionality)
        setTimeout(() => {
            if (email && email.includes('@')) {
                setIsSubmitted(true);
            } else {
                setError('Please enter a valid email address');
            }
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
        }}>
            <div style={{
                background: 'white',
                borderRadius: '24px',
                padding: '40px',
                maxWidth: '480px',
                width: '100%',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            }}>
                {!isSubmitted ? (
                    <>
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1F2937', marginBottom: '8px' }}>Forgot Password?</h1>
                            <p style={{ color: '#6B7280' }}>Enter your email to reset your password</p>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontWeight: 500, marginBottom: '8px', color: '#374151' }}>Email Address</label>
                                <input
                                    type="email"
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        border: '1px solid #E5E7EB',
                                        borderRadius: '12px',
                                        fontSize: '14px',
                                    }}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            {error && (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '12px',
                                    background: '#FEE2E2',
                                    borderRadius: '12px',
                                    color: '#DC2626',
                                    fontSize: '14px',
                                    marginBottom: '20px',
                                }}>
                                    {error}
                                </div>
                            )}
                            <button
                                type="submit"
                                style={{
                                    width: '100%',
                                    padding: '14px',
                                    background: '#2563EB',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                }}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Sending...' : 'Send Reset Instructions'}
                            </button>
                        </form>
                        <div style={{ textAlign: 'center', marginTop: '20px' }}>
                            <a onClick={() => navigate('/login')} style={{ color: '#2563EB', textDecoration: 'none', cursor: 'pointer' }}>← Back to Login</a>
                        </div>
                    </>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📧</div>
                        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Check Your Email</h3>
                        <p style={{ color: '#6B7280', marginBottom: '20px' }}>We've sent password reset instructions to {email}</p>
                        <button
                            onClick={() => navigate('/login')}
                            style={{
                                padding: '12px 24px',
                                background: '#2563EB',
                                color: 'white',
                                border: 'none',
                                borderRadius: '12px',
                                cursor: 'pointer',
                            }}
                        >
                            Back to Login
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};