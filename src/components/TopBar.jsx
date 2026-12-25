import React from 'react';
import { MapPin, Mail, Terminal } from 'lucide-react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container topbar-container">
        <div className="topbar-left">
          <span className="status-indicator" aria-hidden="true"></span>
          <span className="topbar-status">Open to Senior Software Engineer &amp; AI Systems roles</span>
          <span className="badge-divider" aria-hidden="true"></span>
          <span className="topbar-meta">
            <MapPin size={13} aria-hidden="true" />
            New Delhi, India
          </span>
        </div>

        <div className="topbar-right">
          <a href="mailto:premjeet121997@gmail.com" className="topbar-link">
            <Mail size={13} aria-hidden="true" />
            premjeet121997@gmail.com
          </a>
          <span className="badge-divider" aria-hidden="true"></span>
          <span className="topbar-meta mono">
            <Terminal size={13} aria-hidden="true" />
            7+ yrs exp
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
