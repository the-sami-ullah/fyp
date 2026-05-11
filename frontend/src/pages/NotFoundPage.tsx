export {};

import React from 'react';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
    const navigate = useNavigate();

    const styles = {
        container: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
        },
        content: {
            textAlign: 'center' as const,
            padding: '40px',
        },
        code: {
            fontSize: '120px',
            fontWeight: 800,
            color: '#2563EB',
            marginBottom: '16px',
        },
        title: {
            fontSize: '24px',
            fontWeight: 600,
            color: '#1F2937',
            marginBottom: '12px',
        },
        message: {
            color: '#6B7280',
            marginBottom: '32px',
        },
        button: {
            padding: '12px 28px',
            background: '#2563EB',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <div style={styles.code}>404</div>
                <h1 style={styles.title}>Page Not Found</h1>
                <p style={styles.message}>The page you're looking for doesn't exist or has been moved.</p>
                <button style={styles.button} onClick={() => navigate('/')}>
                    ← Back to Home
                </button>
            </div>
        </div>
    );
};