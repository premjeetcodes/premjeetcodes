import React from 'react';
import './GlassCard.css';

const GlassCard = ({ children, className = '', hoverEffect = true }) => {
  return (
    <div className={`glass-panel glass-card ${hoverEffect ? 'hover-effect' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;
