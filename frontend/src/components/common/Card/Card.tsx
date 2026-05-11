import React from 'react';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  padding?: 'none' | 'small' | 'medium' | 'large';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  className = '',
  padding = 'medium',
  onClick,
}) => {
  const getPaddingClass = () => {
    switch (padding) {
      case 'none': return 'card-padding-none';
      case 'small': return 'card-padding-sm';
      case 'large': return 'card-padding-lg';
      default: return 'card-padding-md';
    }
  };

  return (
    <div className={`card ${getPaddingClass()} ${onClick ? 'card-clickable' : ''} ${className}`} onClick={onClick}>
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card-content">{children}</div>
    </div>
  );
};