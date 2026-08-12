import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { Blocks, Zap, Cpu, HeartHandshake } from 'lucide-react';
import './About.css';

const features = [
  {
    icon: <Blocks size={32} className="text-gradient-blue" />,
    title: "Full Stack Development",
    desc: "7+ years building scalable web apps with PHP, Node.js, and React.js."
  },
  {
    icon: <Cpu size={32} className="text-gradient-orange" />,
    title: "AI & LLM Integration",
    desc: "Building conversational AI interfaces and orchestrating AI workflows."
  },
  {
    icon: <Zap size={32} className="text-gradient-blue" />,
    title: "Database Optimization",
    desc: "Expertise in PostgreSQL, MySQL, and MongoDB design and performance."
  },
  {
    icon: <HeartHandshake size={32} className="text-gradient-orange" />,
    title: "Cloud Deployment",
    desc: "Deploying and managing robust infrastructure on AWS and GCP."
  }
];

const About = () => {
  return (
    <AnimatedSection id="about" className="about-section">
      <div className="about-grid">
        {features.map((feature, index) => (
          <GlassCard key={index} className="about-card">
            <div className="about-icon-container">
              {feature.icon}
            </div>
            <div className="about-content">
              <h3 className="about-title">{feature.title}</h3>
              {/* <p className="about-desc">{feature.desc}</p> */}
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default About;
