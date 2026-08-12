import React from 'react';
import './GlowButton.css';

const GlowButton = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
  return (
    <button
      type={type}
      className={`glow-button ${variant} ${className}`}
      onClick={onClick}
    >
      <span className="glow-button-content">{children}</span>
    </button>
  );
};

export default GlowButton;
