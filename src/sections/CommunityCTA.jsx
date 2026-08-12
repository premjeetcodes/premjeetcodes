import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlowButton from '../components/GlowButton';
import { Link } from 'react-router-dom';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './CommunityCTA.css';

const CommunityCTA = () => {
  return (
    <AnimatedSection className="community-section">
      <AnimatedBlocks variant={1} />
      <div className="community-banner glass-panel">
        <div className="community-content">
          <h2 className="community-title">Let's Connect</h2>
          <h3 className="community-subtitle">Build something <span className="text-gradient-orange">amazing</span></h3>
          <p className="community-desc">
            Let's work together to transform your complex ideas into powerful digital realities.
          </p>
          <div className="community-actions">
            <Link to="/contact">
              <GlowButton>Get in Touch</GlowButton>
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CommunityCTA;
