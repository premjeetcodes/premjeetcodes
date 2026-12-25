import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import GlowButton from '../components/GlowButton';
import { profile } from '../data/profileData';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore if clipboard blocked
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please include a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="page-wrapper">
      <AnimatedSection>
        <div className="section-header-center">
          <span className="section-eyebrow">Contact</span>
          <h1 className="section-title">
            Get In <span className="text-gradient-orange">Touch</span>
          </h1>
          <p className="section-subtitle">
            Reach out about Senior Software Engineer roles, backend architecture reviews, or AI/LLM systems development.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info-panel glass-panel">
            <h2 className="contact-panel-title">Direct Contact</h2>
            <p className="contact-panel-desc">
              Based in {profile.location} and open to remote, hybrid, and enterprise opportunities worldwide.
            </p>

            <div className="contact-detail-list">
              <a href={profile.emailHref} className="contact-detail-item">
                <span className="detail-icon"><Mail size={18} aria-hidden="true" /></span>
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{profile.email}</span>
                </div>
              </a>

              <a href={profile.phoneHref} className="contact-detail-item">
                <span className="detail-icon"><Phone size={18} aria-hidden="true" /></span>
                <div>
                  <span className="detail-label">Phone / WhatsApp</span>
                  <span className="detail-value mono">{profile.phone}</span>
                </div>
              </a>

              <div className="contact-detail-item">
                <span className="detail-icon"><MapPin size={18} aria-hidden="true" /></span>
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <button type="button" onClick={handleCopyEmail} className="contact-social-btn" style={{ cursor: 'pointer' }}>
                {copiedEmail ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copiedEmail ? 'Email Copied' : 'Copy Email'}
              </button>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social-btn">
                <FaLinkedinIn size={16} aria-hidden="true" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact-social-btn">
                <FaGithub size={16} aria-hidden="true" /> GitHub
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-social-btn">
                <FaWhatsapp size={17} aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-form-panel glass-panel">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && <span id="error-name" className="field-error" role="alert">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && <span id="error-email" className="field-error" role="alert">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject (optional)</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Senior Backend Engineer opportunity / AI architecture"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share role details, system goals, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                ></textarea>
                {errors.message && <span id="error-message" className="field-error" role="alert">{errors.message}</span>}
              </div>

              <GlowButton type="submit" className="full-width">
                <Send size={16} aria-hidden="true" /> Open Email Draft
              </GlowButton>

              {submitted && (
                <div className="form-success" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Email draft prepared in your mail client. If it didn&apos;t open, write directly to{' '}
                    <a href={profile.emailHref}>{profile.email}</a>.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default ContactPage;
