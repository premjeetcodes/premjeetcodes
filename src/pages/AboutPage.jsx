import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import About from '../sections/About';
import Experience from '../sections/Experience';
import TechStack from '../sections/TechStack';
import { profile } from '../data/profileData';

const AboutPage = () => {
  return (
    <div className="page-wrapper">
      <AnimatedSection>
        <div className="section-header-center" style={{ marginBottom: '2.25rem' }}>
          <span className="section-eyebrow">Professional Summary</span>
          <h1 className="section-title">
            About <span className="text-gradient-blue">{profile.name}</span>
          </h1>
          <p className="section-subtitle">{profile.headlineRole}</p>
        </div>

        <div
          className="glass-panel"
          style={{
            overflow: 'hidden',
            maxWidth: '880px',
            margin: '0 auto 2rem',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ position: 'relative', height: '190px', overflow: 'hidden', background: '#090b14' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/ai-core-banner.jpg`}
              alt="Abstract dark neural fiber visualization representing AI and backend architecture"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9, 11, 20, 0.85), transparent 65%)',
              }}
            />
          </div>
          <div
            style={{
              padding: '2.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, margin: 0 }}>
            {profile.summary}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem 1.5rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.88rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <MapPin size={15} style={{ color: 'var(--accent-blue-light)' }} aria-hidden="true" />
              {profile.location}
            </span>
            <a href={profile.emailHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <Mail size={15} style={{ color: 'var(--accent-blue-light)' }} aria-hidden="true" />
              {profile.email}
            </a>
            <a href={profile.phoneHref} className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <Phone size={15} style={{ color: 'var(--accent-blue-light)' }} aria-hidden="true" />
              {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <FaLinkedinIn size={15} style={{ color: 'var(--accent-blue-light)' }} aria-hidden="true" />
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <FaGithub size={15} style={{ color: 'var(--accent-blue-light)' }} aria-hidden="true" />
              GitHub
            </a>
          </div>
          </div>
        </div>
      </AnimatedSection>

      <About />
      <Experience />
      <TechStack />
    </div>
  );
};

export default AboutPage;
