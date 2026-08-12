import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlowButton from '../components/GlowButton';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="page-wrapper" style={{ paddingTop: '4rem' }}>
      <AnimatedSection>
        <h1 className="section-title">Get In <span className="text-gradient-orange">Touch</span></h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginTop: '3rem' }}>
          
          <div className="contact-info-panel">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>Let's talk about your project.</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>I'd love to hear from you. Whether you have a question about my services, pricing, or anything else, I am ready to answer all your questions.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Phone className="text-gradient-multi" size={24} /> <span>+91 8851961652</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Mail className="text-gradient-multi" size={24} /> <span>premjeet121997@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <MapPin className="text-gradient-multi" size={24} /> <span>New Delhi, India</span>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px' }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
                <input type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }} placeholder="John Doe" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
                <input type="email" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }} placeholder="john@example.com" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message</label>
                <textarea rows="5" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }} placeholder="Tell us about your project..."></textarea>
              </div>
              <GlowButton type="button">Send Message</GlowButton>
            </form>
          </div>

        </div>
      </AnimatedSection>
    </div>
  );
};

export default ContactPage;
