import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { Monitor, Briefcase, GraduationCap, Users, Cpu, BarChart } from 'lucide-react';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './Services.css';

const services = [
  {
    icon: <Monitor size={40} className="text-gradient-multi" />,
    title: "Full Stack Web Apps",
    desc: "Building scalable web applications using PHP, Node.js, and React.js."
  },
  {
    icon: <Cpu size={40} className="text-gradient-multi" />,
    title: "AI Chatbots & Workflows",
    desc: "Developing conversational AI and orchestrating LLM workflows."
  },
  {
    icon: <BarChart size={40} className="text-gradient-multi" />,
    title: "Enterprise Solutions",
    desc: "Creating custom ERPs, CRMs, and complex reporting dashboards."
  },
  {
    icon: <Users size={40} className="text-gradient-multi" />,
    title: "Database Optimization",
    desc: "Designing and optimizing PostgreSQL, MySQL, and MongoDB databases."
  },
  {
    icon: <Briefcase size={40} className="text-gradient-multi" />,
    title: "API Integration",
    desc: "Integrating powerful 3rd-party APIs like OpenAI, Stripe, and Twilio."
  },
  {
    icon: <GraduationCap size={40} className="text-gradient-multi" />,
    title: "Cloud Deployment",
    desc: "Deploying secure and scalable applications on AWS and GCP."
  }
];

const Services = () => {
  return (
    <AnimatedSection id="services" className="services-section">
      <AnimatedBlocks variant={2} />
      <div className="services-content-wrapper">
        <h2 className="section-title">My <span className="text-gradient-blue">Expertise</span></h2>
        <p className="services-subtitle">Powered by AI & Modern Technologies</p>
      
      <div className="services-grid">
        {services.map((service, index) => (
          <GlassCard key={index} className="service-card multi-border">
            <div className="service-icon-wrapper">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </GlassCard>
        ))}
      </div>
      </div>
    </AnimatedSection>
  );
};

export default Services;
