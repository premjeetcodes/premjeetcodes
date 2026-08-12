import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const RefundPolicyPage = () => {
  return (
    <div className="page-wrapper" style={{ paddingTop: '4rem' }}>
      <AnimatedSection>
        <h1 className="section-title">Refund <span className="text-gradient-orange">Policy</span></h1>
        <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <p>At PremjeetCodes, I strive to ensure absolute satisfaction with my services. My refund policy is designed to be fair and transparent.</p>
            
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>Digital Services</h3>
            <p>Due to the nature of custom software development, refunds are typically handled on a milestone basis as outlined in the project contract. Once a milestone is approved and delivered, payments for that milestone are non-refundable.</p>
            
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>Cancellation</h3>
            <p>If you wish to cancel a project before any work has commenced, a full refund of any deposits will be issued. If work has commenced, you will be billed only for the hours/work completed up to the point of cancellation.</p>
            
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2rem' }}>Contact</h3>
            <p>If you have any questions about my refund policy, please contact me at premjeet121997@gmail.com.</p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default RefundPolicyPage;
