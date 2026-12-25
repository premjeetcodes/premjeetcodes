import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import GlowButton from '../components/GlowButton';
import VectorNetwork from '../components/VectorNetwork';
import CodeConsole from '../components/CodeConsole';
import { profile, heroMetrics } from '../data/profileData';
import './Hero.css';

const Hero = () => {
  const openAIAssistant = () => {
    window.dispatchEvent(new CustomEvent('open-ai-assistant'));
  };

  return (
    <section className="hero-section" id="home">
      <VectorNetwork nodeCount={32} />
      <div className="hero-grid-bg" aria-hidden="true"></div>

      <div className="container hero-layout">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-eyebrow-row">
            <span className="hero-role-badge mono">
              <span className="pulse-dot" aria-hidden="true"></span>
              {profile.role}
            </span>
            <span className="hero-location-badge">
              <MapPin size={14} aria-hidden="true" />
              {profile.location}
            </span>
          </div>

          <h1 className="hero-title">
            {profile.name}
            <span className="hero-title-sub text-gradient-multi">
              Backend &amp; AI Systems
            </span>
          </h1>

          <p className="hero-description">{profile.shortSummary}</p>

          <div className="hero-actions">
            <Link to="/#experience">
              <GlowButton>
                View Experience <ArrowRight size={16} aria-hidden="true" />
              </GlowButton>
            </Link>
            <GlowButton variant="secondary" onClick={openAIAssistant}>
              <Sparkles size={16} aria-hidden="true" /> Ask My AI Twin
            </GlowButton>
          </div>

          <div className="hero-quick-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="quick-link">
              <FaGithub size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="quick-link">
              <FaLinkedinIn size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a href={profile.emailHref} className="quick-link">
              <Mail size={16} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <CodeConsole />
        </motion.div>
      </div>

      <div className="container">
        <motion.div
          className="hero-metrics-grid"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="metric-cell glass-panel">
              <span className="metric-value mono text-gradient-blue">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-sub">{metric.sub}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
