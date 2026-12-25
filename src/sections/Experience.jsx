import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { experiences } from '../data/profileData';
import './Experience.css';

const Experience = () => {
  return (
    <AnimatedSection id="experience" className="experience-section">
      <div className="section-header-center">
        <span className="section-eyebrow">
          <Briefcase size={13} aria-hidden="true" /> Career Timeline
        </span>
        <h2 className="section-title">
          Professional <span className="text-gradient-blue">Experience</span>
        </h2>
        <p className="section-subtitle">
          7+ years delivering enterprise CRM/ERP suites, multi-tenant platforms, high-frequency trading systems, and production AI workflows.
        </p>
      </div>

      <div className="timeline">
        {experiences.map((exp) => (
          <article key={exp.id} className="timeline-item">
            <div className="timeline-rail" aria-hidden="true">
              <span className={`timeline-node ${exp.current ? 'current' : ''}`}></span>
            </div>

            <GlassCard className="experience-card">
              <div className="exp-header">
                <div className="exp-identity">
                  {exp.logo && (
                    <div className={`exp-logo-box ${exp.logoWide ? 'wide' : ''}`}>
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        loading="lazy"
                        className="exp-logo-img"
                      />
                    </div>
                  )}
                  <div className="exp-title-block">
                    <div className="exp-role-row">
                      <h3 className="exp-role">{exp.role}</h3>
                      {exp.current && <span className="exp-current-pill mono">Current</span>}
                    </div>
                    <p className="exp-company">
                      {exp.company}
                      {exp.client ? <span className="exp-client"> ({exp.client})</span> : null}
                    </p>
                    <p className="exp-project mono">Project: {exp.project}</p>
                  </div>
                </div>

                <div className="exp-meta">
                  <span className="exp-meta-item mono">
                    <Calendar size={14} aria-hidden="true" />
                    {exp.period}
                  </span>
                  <span className="exp-meta-item">
                    <MapPin size={14} aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="exp-badges">
                {exp.impactBadges.map((badge) => (
                  <span key={badge} className="impact-pill mono">
                    {badge}
                  </span>
                ))}
              </div>

              <ul className="exp-highlights">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="exp-highlight-item">
                    <CheckCircle2 size={16} className="exp-check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-stack">
                {exp.stack.map((tech) => (
                  <span key={tech} className="stack-chip mono">
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Experience;
