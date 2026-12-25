import React, { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { projects } from '../data/profileData';
import './ProjectShowcase.css';

const filterOptions = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai', label: 'AI & LLM' },
  { id: 'enterprise', label: 'Enterprise CRM / ERP' },
  { id: 'backend', label: 'Distributed Backend' },
];

const ProjectShowcase = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <AnimatedSection id="showcase" className="showcase-section">
      <div className="section-header-center">
        <span className="section-eyebrow">
          <Layers size={13} aria-hidden="true" /> Selected Architecture
        </span>
        <h2 className="section-title">
          Key Engineering <span className="text-gradient-multi">Projects</span>
        </h2>
        <p className="section-subtitle">
          Production AI platforms, enterprise CRM suites, and low-latency distributed systems engineered from architecture to deployment.
        </p>

        <div className="showcase-filters" role="group" aria-label="Filter projects by domain">
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`filter-btn ${filter === option.id ? 'active' : ''}`}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="showcase-grid">
        {filteredProjects.map((project) => (
          <GlassCard key={project.id} className="showcase-card">
            <div className="showcase-media">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="showcase-img"
              />
              <div className="showcase-media-scrim" aria-hidden="true" />
              <div className="showcase-card-top">
                <span className={`category-pill mono cat-${project.category}`}>
                  {project.categoryLabel}
                </span>
                <span className="project-metric-pill mono">{project.metric}</span>
              </div>
            </div>

            <div className="showcase-info">
              <h3 className="showcase-title">{project.title}</h3>
              <p className="showcase-subtitle-line mono">{project.subtitle}</p>
              <p className="showcase-summary">{project.summary}</p>

              <ul className="showcase-highlights">
                {project.highlights.map((point, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} className="highlight-icon" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="showcase-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default ProjectShowcase;
