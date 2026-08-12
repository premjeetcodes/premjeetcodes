import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import GlowButton from '../components/GlowButton';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './PortfolioHighlights.css';

const works = [
  {
    title: "SalesTown CRM",
    category: "ERP & Lead Management",
    desc: "A comprehensive CRM and Lead Management Platform.",
    gradient: "linear-gradient(135deg, #0088ff, #00d2ff)"
  },
  {
    title: "AI Chatbot",
    category: "LLM & MCP Integration",
    desc: "Conversational interface connecting LLMs to backend APIs.",
    gradient: "linear-gradient(135deg, #ff7b00, #ffa94d)"
  },
  {
    title: "Forus Electric",
    category: "E-commerce Platform",
    desc: "Multi-language online store for electrical products.",
    gradient: "linear-gradient(135deg, #10b981, #34d399)"
  }
];

const PortfolioHighlights = () => {
  return (
    <AnimatedSection id="portfolio" className="portfolio-highlights">
      <AnimatedBlocks variant={3} />
      <div className="section-header">
        <div>
          <h2 className="section-title text-left">Featured <span className="text-gradient-blue">Projects</span></h2>
          <p className="section-subtitle">A glimpse into my recent successful projects.</p>
        </div>
        <Link to="/portfolio" className="view-all-btn">
          View All <ArrowRight size={18} />
        </Link>
      </div>

      <div className="works-grid">
        {works.map((work, index) => (
          <GlassCard key={index} className="work-card">
            <div className="work-image-placeholder" style={{ background: work.gradient }}>
              <span className="work-category">{work.category}</span>
            </div>
            <div className="work-info">
              <h3>{work.title}</h3>
              <p>{work.desc}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default PortfolioHighlights;
