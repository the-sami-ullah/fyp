export {};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictionApi, PredictionHistory } from '../../api/predictionApi';

export const AnalysisHistory: React.FC = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState<PredictionHistory[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await predictionApi.getPredictionHistory();
                setHistory(data);
            } catch (error) {
                console.error('Failed to load history:', error);
            } finally {
                setIsLoading(false);
            }
        };
        loadHistory();
    }, []);

    const styles = {
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '24px',
        },
        header: {
            marginBottom: '28px',
        },
        title: {
            fontSize: '28px',
            fontWeight: 700,
            color: '#1F2937',
            marginBottom: '8px',
        },
        subtitle: {
            color: '#6B7280',
        },
        tableContainer: {
            background: 'white',
            borderRadius: '20px',
            border: '1px solid #E5E7EB',
            overflow: 'hidden',
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse' as const,
        },
        th: {
            padding: '16px',
            textAlign: 'left' as const,
            borderBottom: '1px solid #E5E7EB',
            color: '#6B7280',
            fontWeight: 600,
            fontSize: '13px',
        },
        td: {
            padding: '16px',
            borderBottom: '1px solid #F3F4F6',
            color: '#374151',
        },
        viewBtn: {
            padding: '6px 16px',
            background: '#2563EB',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '12px',
        },
        loading: {
            textAlign: 'center' as const,
            padding: '60px',
        },
    };

    if (isLoading) {
        return <div style={styles.loading}>Loading history...</div>;
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Analysis History</h1>
                <p style={styles.subtitle}>View all your previous X-ray analyses</p>
            </div>
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Date</th>
                            <th style={styles.th}>KL Grade</th>
                            <th style={styles.th}>Confidence</th>
                            <th style={styles.th}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item) => (
                            <tr key={item.id}>
                                <td style={styles.td}>{new Date(item.date).toLocaleDateString()}</td>
                                <td style={styles.td}>
                                    <span style={{
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        background: item.klGrade <= 1 ? '#D1FAE5' : item.klGrade <= 2 ? '#FEF3C7' : '#FEE2E2',
                                        color: item.klGrade <= 1 ? '#059669' : item.klGrade <= 2 ? '#D97706' : '#DC2626',
                                    }}>
                                        KL-{item.klGrade}
                                    </span>
                                </td>
                                <td style={styles.td}>{item.confidence}%</td>
                                <td style={styles.td}>
                                    <button style={styles.viewBtn} onClick={() => navigate(`/analysis/${item.id}`)}>
                                        View Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};