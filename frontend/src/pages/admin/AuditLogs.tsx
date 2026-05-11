export {};

import React, { useState, useEffect } from 'react';
import { adminApi, AuditLog } from '../../api/adminApi';
import './AuditLogs.css';

export const AuditLogs: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setIsLoading(true);
    try {
      const data = await adminApi.getAuditLogs();
      setLogs(data);
    } catch (error) {
      console.error('Failed to load audit logs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'LOGIN': return '🔐';
      case 'UPLOAD': return '📤';
      case 'PREDICTION': return '🔬';
      case 'GENERATE': return '🎨';
      case 'USER_UPDATE': return '👤';
      default: return '📝';
    }
  };

  if (isLoading) {
    return (
      <div className="audit-loading">
        <div className="spinner"></div>
        <p>Loading audit logs...</p>
      </div>
    );
  }

  return (
    <div className="audit-logs">
      <div className="page-header">
        <h1>Audit Logs</h1>
        <p>Track all system activities and user actions</p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          placeholder="🔍 Search by user or action..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          aria-label="Search audit logs by user or action"
        />
        <select 
          value={actionFilter} 
          onChange={(e) => setActionFilter(e.target.value)} 
          className="filter-select"
          aria-label="Filter audit logs by action type"
          title="Filter by action type"
        >
          <option value="all">All Actions</option>
          <option value="LOGIN">Login</option>
          <option value="UPLOAD">Upload</option>
          <option value="PREDICTION">Prediction</option>
          <option value="GENERATE">Generate</option>
          <option value="USER_UPDATE">User Update</option>
        </select>
        <button 
          className="refresh-btn" 
          onClick={loadLogs}
          aria-label="Refresh audit logs"
        >
          ⟳ Refresh
        </button>
      </div>

      <div className="logs-container">
        {filteredLogs.map((log) => (
          <div key={log.id} className={`log-item ${log.status}`}>
            <div className="log-icon" aria-hidden="true">{getActionIcon(log.action)}</div>
            <div className="log-content">
              <div className="log-header">
                <span className="log-action">{log.action}</span>
                <span className="log-user">{log.userName}</span>
                <span className="log-time">{new Date(log.timestamp).toLocaleString()}</span>
              </div>
              <div className="log-details">
                <span>Resource: {log.resource}</span>
                <span>IP: {log.ipAddress}</span>
                {log.details && <span>Details: {log.details}</span>}
              </div>
            </div>
            <div 
              className={`log-status ${log.status}`}
              aria-label={`Status: ${log.status}`}
              title={`Status: ${log.status}`}
            >
              {log.status === 'success' ? '✓' : '✗'}
            </div>
          </div>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <div className="no-results" role="status" aria-label="No audit logs found">
          <p>No audit logs found</p>
        </div>
      )}
    </div>
  );
};