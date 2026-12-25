import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { projects } from '../data/profileData';
import './PortfolioHighlights.css';

const PortfolioHighlights = () => {
  const featured = projects.slice(0, 3);

  return (
    <AnimatedSection id="portfolio" className="portfolio-highlights">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title text-left">
            Signature <span className="text-gradient-blue">Systems</span>
          </h2>
          <p className="section-subtitle">
            Flagship AI, voice automation, and enterprise CRM systems built in production.
          </p>
        </div>
        <Link to="/portfolio" className="view-all-btn">
          All Case Studies <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="works-grid">
        {featured.map((work) => (
          <GlassCard key={work.id} className="work-card">
            <div className="work-media">
              <img src={work.image} alt={work.imageAlt} loading="lazy" className="work-img" />
              <div className="work-media-scrim" aria-hidden="true" />
              <div className="work-top-row">
                <span className="work-category mono">{work.categoryLabel}</span>
                <span className="work-metric mono">{work.metric}</span>
              </div>
            </div>
            <div className="work-info">
              <h3 className="work-title">{work.title}</h3>
              <p className="work-desc">{work.summary}</p>
              <div className="work-tags">
                {work.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="work-tag mono">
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

export default PortfolioHighlights;
