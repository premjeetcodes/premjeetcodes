import React from 'react';
import { Blocks, Cpu, Database, Cloud } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { engineeringPillars } from '../data/profileData';
import './About.css';

const iconComponents = [Blocks, Cpu, Database, Cloud];
const tones = ['blue', 'orange', 'blue', 'emerald'];

const About = () => {
  return (
    <AnimatedSection id="about" className="about-section">
      <div className="about-grid">
        {engineeringPillars.map((feature, index) => {
          const IconComponent = iconComponents[index];
          return (
            <GlassCard key={feature.title} className="about-card">
              <div className={`about-icon-container tone-${tones[index]}`}>
                <IconComponent size={22} aria-hidden="true" />
              </div>
              <div className="about-content">
                <h3 className="about-title">{feature.title}</h3>
                <p className="about-desc">{feature.desc}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AnimatedSection>
  );
};

export default About;
