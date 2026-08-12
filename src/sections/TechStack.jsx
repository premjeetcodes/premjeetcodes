import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import './TechStack.css';
import { motion } from 'framer-motion';

// We'll use simple text/emoji or CSS for logos if SVG is not available, 
// to keep it looking like the image grid.
const techStack = [
  { name: 'PHP', color: '#777bb3' },
  { name: 'Node.js', color: '#8cc84b' },
  { name: 'React.js', color: '#61dafb' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'MongoDB', color: '#47a248' },
  { name: 'MySQL', color: '#00758f' },
  { name: 'Laravel', color: '#ff2d20' },
  { name: 'Express.js', color: '#ffffff' },
  { name: 'OpenAI / Claude', color: '#ff7b00' },
  { name: 'Pinecone', color: '#00a8ff' },
  { name: 'Flowise', color: '#ffcc00' },
  { name: 'AWS', color: '#ff9900' },
  { name: 'GCP', color: '#4285F4' },
];

const TechStack = () => {
  return (
    <AnimatedSection id="tech" className="tech-section">
      <h2 className="section-title">Technologies I <span className="text-gradient-orange">Work With</span></h2>
      
      <div className="tech-grid">
        {techStack.map((tech, index) => (
          <motion.div 
            key={index} 
            className="tech-item glass-panel"
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="tech-logo" style={{ color: tech.color }}>
              {/* Fallback to initials if we don't have SVGs */}
              <span className="tech-initial" style={{ borderColor: tech.color }}>
                 {tech.name.substring(0, 2).toUpperCase()}
              </span>
            </div>
            <span className="tech-name">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default TechStack;
