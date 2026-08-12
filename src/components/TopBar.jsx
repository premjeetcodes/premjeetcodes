import React from 'react';
import { Rocket, Code, Settings, TrendingUp } from 'lucide-react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container topbar-container">

        <div className="topbar-left">
          <span className="badge-icon"><Rocket size={14} /></span> Innovate
          <span className="badge-divider"></span>
          <span className="badge-icon"><Code size={14} /></span> Build
          <span className="badge-divider"></span>
          <span className="badge-icon"><Settings size={14} /></span> Automate
          <span className="badge-divider"></span>
          <span className="badge-icon"><TrendingUp size={14} /></span> Scale
        </div>

        <div className="topbar-right">
          <span className="badge-text">Reliable. Scalable. Secure. <span className="text-gradient-blue">Built for your Business.</span></span>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
