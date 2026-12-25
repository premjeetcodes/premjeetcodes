import React from 'react';
import { Code2, Layers, Cpu, Database, Network, Cloud, Plug, ShieldCheck } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { skillCategories } from '../data/profileData';
import './TechStack.css';

const categoryIcons = {
  languages: <Code2 size={18} aria-hidden="true" />,
  frameworks: <Layers size={18} aria-hidden="true" />,
  ai: <Cpu size={18} aria-hidden="true" />,
  databases: <Database size={18} aria-hidden="true" />,
  architecture: <Network size={18} aria-hidden="true" />,
  cloud: <Cloud size={18} aria-hidden="true" />,
  libraries: <Plug size={18} aria-hidden="true" />,
  practices: <ShieldCheck size={18} aria-hidden="true" />,
};

const TechStack = () => {
  return (
    <AnimatedSection id="skills" className="tech-section">
      <div className="section-header-center">
        <span className="section-eyebrow">Technical Matrix</span>
        <h2 className="section-title">
          Technical <span className="text-gradient-orange">Skills</span>
        </h2>
        <p className="section-subtitle">
          Core languages, frameworks, AI/LLM tooling, databases, architecture patterns, and cloud infrastructure used in production.
        </p>
      </div>

      <div className="skills-matrix-grid">
        {skillCategories.map((cat) => (
          <GlassCard key={cat.id} className={`skill-group-card ${cat.id === 'ai' ? 'highlight-ai' : ''}`}>
            <div className="skill-group-header">
              <span className="skill-group-icon">{categoryIcons[cat.id]}</span>
              <h3 className="skill-group-title">{cat.title}</h3>
            </div>
            <div className="skill-pills">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-pill mono">
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default TechStack;
