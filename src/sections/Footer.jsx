import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { FaWhatsapp, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { profile } from '../data/profileData';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid glass-panel">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span className="logo-badge mono">{profile.shortName}</span>
              <span>{profile.name}</span>
            </Link>
            <p className="footer-desc">
              {profile.headlineRole}. Architecting scalable distributed backends, RESTful microservices, and production AI systems with 7+ years of experience.
            </p>
            <div className="verified-badge mono">
              <ShieldCheck size={15} className="badge-emerald" aria-hidden="true" />
              <span>Available for Senior Engineering roles</span>
            </div>

            <div className="footer-socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <FaGithub size={18} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <FaLinkedinIn size={17} aria-hidden="true" />
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp">
                <FaWhatsapp size={19} aria-hidden="true" />
              </a>
              <a href={profile.emailHref} className="social-icon" aria-label="Email">
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/#experience">Experience</Link></li>
              <li><Link to="/portfolio">Projects</Link></li>
              <li><Link to="/services">Capabilities</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Specializations</h4>
            <ul className="footer-links">
              <li><Link to="/services">Backend &amp; Microservices</Link></li>
              <li><Link to="/services">RAG, Pinecone &amp; MCP</Link></li>
              <li><Link to="/services">Enterprise CRM &amp; ERP</Link></li>
              <li><Link to="/services">Database &amp; Redis Tuning</Link></li>
              <li><Link to="/services">AWS, GCP &amp; CI/CD</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <div className="contact-info">
              <a href={profile.phoneHref} className="contact-link mono">
                <Phone size={15} aria-hidden="true" /> {profile.phone}
              </a>
              <a href={profile.emailHref} className="contact-link">
                <Mail size={15} aria-hidden="true" /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                <FaLinkedinIn size={15} aria-hidden="true" /> {profile.linkedinLabel}
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                <FaGithub size={15} aria-hidden="true" /> {profile.githubLabel}
              </a>
              <div className="contact-link">
                <MapPin size={15} aria-hidden="true" /> {profile.location}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="mono footer-stack-note">Built with React · Vite · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
