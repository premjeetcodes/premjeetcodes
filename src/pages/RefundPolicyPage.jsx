import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { profile } from '../data/profileData';

const RefundPolicyPage = () => {
  return (
    <div className="page-wrapper">
      <AnimatedSection>
        <div className="section-header-center">
          <span className="section-eyebrow">Consulting</span>
          <h1 className="section-title">
            Engagement &amp; <span className="text-gradient-orange">Cancellation</span>
          </h1>
        </div>

        <div className="glass-panel" style={{ padding: '2.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            For independent architecture consulting or engineering engagements, terms and deliverables are agreed in writing before work begins.
          </p>

          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Milestone Scope</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Deliverables are tracked per milestone. Completed and approved milestones are non-refundable once delivered.
          </p>

          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Cancellation</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Engagements cancelled prior to kickoff receive a full refund of any advance deposit. Once work starts, billing reflects only the effort completed up to the cancellation date.
          </p>

          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Contact</h2>
          <p style={{ margin: 0 }}>
            Questions? Write to <a href={profile.emailHref}>{profile.email}</a>.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default RefundPolicyPage;
