import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import GlowButton from '../components/GlowButton';
import { profile } from '../data/profileData';
import './CommunityCTA.css';

const bannerImg = `${import.meta.env.BASE_URL}images/ai-core-banner.webp`;

const CommunityCTA = () => {
  return (
    <AnimatedSection className="community-section">
      <div
        className="community-banner glass-panel"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="community-scrim" aria-hidden="true" />
        <div className="community-content">
          <span className="section-eyebrow community-eyebrow">Let&apos;s Work Together</span>
          <h2 className="community-title">
            Hiring for a <span className="text-gradient-orange">Senior Engineer</span> or building AI systems?
          </h2>
          <p className="community-desc">
            I&apos;m open to Senior Software Engineer, Backend / Full Stack, and AI Systems roles — plus architecture consulting for high-throughput enterprise platforms.
          </p>
          <div className="community-actions">
            <Link to="/contact">
              <GlowButton>
                Start a Conversation <ArrowRight size={16} aria-hidden="true" />
              </GlowButton>
            </Link>
            <a href={profile.emailHref}>
              <GlowButton variant="secondary" className="banner-secondary-btn">
                <Mail size={16} aria-hidden="true" /> Email Directly
              </GlowButton>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <GlowButton variant="secondary" className="banner-secondary-btn">
                <FaLinkedinIn size={15} aria-hidden="true" /> LinkedIn
              </GlowButton>
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CommunityCTA;
