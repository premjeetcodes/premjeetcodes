import React from 'react';
import { FaWhatsapp, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import './FloatingSocials.css';

const socials = [
  {
    href: 'https://github.com/premjeetcodes',
    label: 'GitHub profile',
    icon: <FaGithub size={18} aria-hidden="true" />,
    external: true,
  },
  {
    href: 'https://linkedin.com/in/premjeet-dev',
    label: 'LinkedIn profile',
    icon: <FaLinkedinIn size={17} aria-hidden="true" />,
    external: true,
  },
  {
    href: 'mailto:premjeet121997@gmail.com',
    label: 'Send email',
    icon: <Mail size={17} aria-hidden="true" />,
    external: false,
  },
  {
    href: 'https://wa.me/918851961652',
    label: 'Message on WhatsApp',
    icon: <FaWhatsapp size={19} aria-hidden="true" />,
    external: true,
  },
];

const FloatingSocials = () => {
  return (
    <aside className="floating-socials" aria-label="Quick contact links">
      {socials.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          className="floating-btn"
          aria-label={item.label}
          title={item.label}
        >
          {item.icon}
        </a>
      ))}
    </aside>
  );
};

export default FloatingSocials;
