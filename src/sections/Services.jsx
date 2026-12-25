import React from 'react';
import { Server, Cpu, Layers, Database, Radio, Cloud } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { capabilities } from '../data/profileData';
import './Services.css';

const iconMap = {
  backend: <Server size={22} aria-hidden="true" />,
  ai: <Cpu size={22} aria-hidden="true" />,
  crm: <Layers size={22} aria-hidden="true" />,
  database: <Database size={22} aria-hidden="true" />,
  realtime: <Radio size={22} aria-hidden="true" />,
  cloud: <Cloud size={22} aria-hidden="true" />,
};

const Services = () => {
  return (
    <AnimatedSection id="services" className="services-section">
      <div className="section-header-center">
        <span className="section-eyebrow">Core Capabilities</span>
        <h2 className="section-title">
          Engineering <span className="text-gradient-blue">Expertise</span>
        </h2>
        <p className="section-subtitle">
          Production backend systems, enterprise platforms, and AI-integrated workflows built with SOLID principles and clean architecture.
        </p>
      </div>

      <div className="services-grid">
        {capabilities.map((service, index) => (
          <GlassCard key={service.key} className="service-card">
            <div className={`service-icon-wrapper ${index % 2 === 1 ? 'orange' : 'blue'}`}>
              {iconMap[service.key]}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Services;
