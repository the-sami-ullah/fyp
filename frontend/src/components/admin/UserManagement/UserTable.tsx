export {};

import React from 'react';
import { User } from '../../../api/adminApi';
// import './UserTable.css';

interface UserTableProps {
  users: User[];
  onUpdateRole: (userId: string, role: User['role']) => void;
  onUpdateStatus: (userId: string, status: User['status']) => void;
  onDeleteUser: (userId: string) => void;
}

export const UserTable: React.FC<UserTableProps> = ({ users, onUpdateRole, onUpdateStatus, onDeleteUser }) => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'suspended': return 'status-suspended';
      default: return 'status-default';
    }
  };

  return (
    <div className="user-table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <div className="user-cell">
                  <div className="user-avatar" aria-hidden="true">{user.name.charAt(0)}</div>
                  <span>{user.name}</span>
                </div>
              </td>
              <td>{user.email}</td>
              <td>
                <select
                  value={user.role}
                  onChange={(e) => onUpdateRole(user.id, e.target.value as User['role'])}
                  className="role-select"
                  aria-label={`Change role for user ${user.name}`}
                  title={`Change role for ${user.name}`}
                >
                  <option value="Patient">Patient</option>
                  <option value="Clinician">Clinician</option>
                  <option value="Researcher">Researcher</option>
                  <option value="Admin">Admin</option>
                </select>
              </td>
              <td>
                <select
                  value={user.status}
                  onChange={(e) => onUpdateStatus(user.id, e.target.value as User['status'])}
                  className={`status-select ${getStatusClass(user.status)}`}
                  aria-label={`Change status for user ${user.name}`}
                  title={`Change status for ${user.name}`}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              <td>{user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : '-'}</td>
              <td>
                <button 
                  className="delete-btn" 
                  onClick={() => onDeleteUser(user.id)}
                  aria-label={`Delete user ${user.name}`}
                  title={`Delete user ${user.name}`}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};