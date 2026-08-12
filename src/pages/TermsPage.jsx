import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const TermsPage = () => {
  return (
    <div className="page-wrapper" style={{ paddingTop: '4rem' }}>
      <AnimatedSection>
        <h1 className="section-title">Terms & <span className="text-gradient-blue">Conditions</span></h1>
        <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>1. Introduction</h3>
            <p>Welcome to PremjeetCodes. These terms and conditions outline the rules and regulations for the use of my website and services.</p>
            
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>2. Intellectual Property Rights</h3>
            <p>Other than the content you own, under these Terms, PremjeetCodes and/or its licensors own all the intellectual property rights and materials contained in this Website.</p>
            
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>3. Restrictions</h3>
            <p>You are specifically restricted from all of the following: publishing any Website material in any other media; selling, sublicensing and/or otherwise commercializing any Website material; publicly performing and/or showing any Website material.</p>
            
            <p style={{ marginTop: '3rem', fontStyle: 'italic', fontSize: '0.9rem' }}>Last updated: August 2026</p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default TermsPage;
