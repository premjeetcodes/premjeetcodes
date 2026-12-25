import React from 'react';
import './GlowButton.css';

const GlowButton = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
}) => {
  return (
    <button
      type={type}
      className={`glow-button ${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="glow-button-content">{children}</span>
    </button>
  );
};

export default GlowButton;
