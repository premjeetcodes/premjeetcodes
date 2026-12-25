import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import About from '../sections/About';
import Experience from '../sections/Experience';
import TechStack from '../sections/TechStack';
import { profile } from '../data/profileData';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="page-wrapper">
      <AnimatedSection>
        <div className="section-header-center about-header">
          <span className="section-eyebrow">Professional Summary</span>
          <h1 className="section-title">
            About <span className="text-gradient-blue">{profile.name}</span>
          </h1>
          <p className="section-subtitle">{profile.headlineRole}</p>
        </div>

        <div className="glass-panel about-summary-card">
          <div className="about-banner-wrap">
            <img
              src={`${import.meta.env.BASE_URL}images/ai-core-banner.webp`}
              alt="Abstract dark neural fiber visualization representing AI and backend architecture"
              className="about-banner-img"
            />
            <div className="about-banner-scrim" aria-hidden="true" />
          </div>

          <div className="about-summary-body">
            <p className="about-summary-text">{profile.summary}</p>

            <div className="about-meta-row">
              <span className="about-meta-link">
                <MapPin size={15} aria-hidden="true" />
                {profile.location}
              </span>
              <a href={profile.emailHref} className="about-meta-link">
                <Mail size={15} aria-hidden="true" />
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="about-meta-link mono">
                <Phone size={15} aria-hidden="true" />
                {profile.phone}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="about-meta-link">
                <FaLinkedinIn size={15} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="about-meta-link">
                <FaGithub size={15} aria-hidden="true" />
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
