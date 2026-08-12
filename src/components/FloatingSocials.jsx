import React from 'react';
import { FaWhatsapp, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';
import './FloatingSocials.css';

const FloatingSocials = () => {
  return (
    <div className="floating-socials">
      <a 
        href="https://github.com/premjeetcodes" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-btn github"
        aria-label="Check out my GitHub"
      >
        <div className="icon-wrapper">
          <FaGithub size={24} />
        </div>
        <div className="pulse"></div>
      </a>

      <a 
        href="https://www.instagram.com/premjeetcodes/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-btn instagram"
        aria-label="Follow me on Instagram"
      >
        <div className="icon-wrapper">
          <FaInstagram size={24} />
        </div>
        <div className="pulse"></div>
      </a>

      <a 
        href="https://linkedin.com/in/premjeet-dev" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-btn linkedin"
        aria-label="Connect with me on LinkedIn"
      >
        <div className="icon-wrapper">
          <FaLinkedinIn size={22} />
        </div>
        <div className="pulse"></div>
      </a>

      <a 
        href="https://wa.me/918851961652" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-btn whatsapp"
        aria-label="Chat with me on WhatsApp"
      >
        <div className="icon-wrapper">
          <FaWhatsapp size={26} />
        </div>
        <div className="pulse"></div>
      </a>
    </div>
  );
};

export default FloatingSocials;
