import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Globe, Mail, Phone, Code, MapPin, ShieldCheck, Zap, Cpu, Briefcase } from 'lucide-react';
import { FaWhatsapp, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      {/* <AnimatedBlocks variant={6} /> */}
      <div className="container">

        {/* Main Footer Content */}
        <div className="footer-grid glass-panel">

          {/* Column 1: Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span className="text-gradient-blue">&lt;PS&gt;</span> Premjeet Singh
            </Link>
            <p className="footer-desc">
              I build websites & applications for impact. With 7+ years of experience, I craft scalable solutions and AI-integrated workflows.
            </p>
            <div className="verified-badge">
              <ShieldCheck size={18} className="text-gradient-orange" />
              <span>Available for new opportunities</span>
            </div>
            
            <div className="footer-socials">
              <a href="https://github.com/premjeetcodes" target="_blank" rel="noreferrer" className="social-icon github" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.instagram.com/premjeetcodes/" target="_blank" rel="noreferrer" className="social-icon instagram" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com/in/premjeet-dev" target="_blank" rel="noreferrer" className="social-icon linkedin" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://wa.me/918851961652" target="_blank" rel="noreferrer" className="social-icon whatsapp" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Column 2: What We Do */}
          <div className="footer-col">
            <h4 className="footer-heading">What We Do</h4>
            <ul className="footer-links">
              <li><Link to="/services">Website Development</Link></li>
              <li><Link to="/services">App Development</Link></li>
              <li><Link to="/services">Software Development</Link></li>
              <li><Link to="/services">Graphic Design</Link></li>
              <li><Link to="/services">SEO & SEM</Link></li>
              <li><Link to="/services">SMM & SMO</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">PremjeetCodes</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/blogs">Blogs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/refund-policy">Refund Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact Me</h4>
            <div className="contact-info">
              <a href="tel:+918851961652" className="contact-link">
                <Phone className="text-gradient-blue" size={18} /> +91 8851961652
              </a>
              <a href="mailto:premjeet121997@gmail.com" className="contact-link">
                <Mail className="text-gradient-blue" size={18} /> premjeet121997@gmail.com
              </a>
              <a href="https://linkedin.com/in/premjeet-dev" target="_blank" rel="noreferrer" className="contact-link">
                <Briefcase className="text-gradient-blue" size={18} /> LinkedIn
              </a>
              <a href="https://github.com/premjeetcodes" target="_blank" rel="noreferrer" className="contact-link">
                <Code className="text-gradient-blue" size={18} /> GitHub
              </a>
              <div className="contact-link">
                <MapPin className="text-gradient-blue" size={18} /> New Delhi, India
              </div>
            </div>
          </div>

        </div>

        {/* Tools / Features Bottom Bar */}
        <div className="footer-features">
          <div className="feature-badge">
            <Zap size={16} className="text-gradient-orange" /> Fast Development
          </div>
          <div className="feature-badge">
            <ShieldCheck size={16} className="text-gradient-blue" /> Lifetime Support
          </div>
          <div className="feature-badge">
            <CheckCircle2 size={16} className="text-gradient-orange" /> Good Performance
          </div>
          <div className="feature-badge">
            <Cpu size={16} className="text-gradient-blue" /> AI Integrations
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} PremjeetCodes All Right Reserved.</p>
          <p className="proudly-indian">
            <Globe size={14} className="text-gradient-orange" /> India <span className="divider">|</span> Proudly Indian
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
