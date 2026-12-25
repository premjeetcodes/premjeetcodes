import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { profile } from '../data/profileData';

const TermsPage = () => {
  return (
    <div className="page-wrapper">
      <AnimatedSection>
        <div className="section-header-center">
          <span className="section-eyebrow">Legal</span>
          <h1 className="section-title">
            Terms &amp; <span className="text-gradient-blue">Usage</span>
          </h1>
        </div>

        <div className="glass-panel" style={{ padding: '2.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>1. Portfolio Purpose</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            This website showcases the engineering experience, architecture work, and technical projects of {profile.name} for hiring, collaboration, and consulting inquiries.
          </p>

          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>2. Content &amp; Attribution</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Original code examples, interactive demos, and visual assets presented here belong to {profile.name} unless otherwise noted. Please reach out before republishing or reusing content commercially.
          </p>

          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>3. Contact</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            For questions regarding roles, architecture reviews, or this site, email <a href={profile.emailHref}>{profile.email}</a>.
          </p>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Last updated: December 2026</p>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default TermsPage;
