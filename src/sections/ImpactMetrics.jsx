import React from 'react';
import { TrendingUp } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { architecturePrinciples } from '../data/profileData';
import './ImpactMetrics.css';

const ImpactMetrics = () => {
  return (
    <AnimatedSection id="impact" className="impact-section">
      <div className="section-header-center">
        <span className="section-eyebrow">
          <TrendingUp size={13} aria-hidden="true" /> Measurable Outcomes
        </span>
        <h2 className="section-title">
          Engineering <span className="text-gradient-orange">Impact</span>
        </h2>
        <p className="section-subtitle">
          Production improvements delivered across ingestion pipelines, database execution plans, API latency, and multi-tenant throughput.
        </p>
      </div>

      <div className="impact-grid">
        {architecturePrinciples.map((item) => (
          <GlassCard key={item.title} className="impact-card">
            <span className="impact-number mono text-gradient-blue">{item.metric}</span>
            <h3 className="impact-title">{item.title}</h3>
            <p className="impact-detail">{item.detail}</p>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default ImpactMetrics;
