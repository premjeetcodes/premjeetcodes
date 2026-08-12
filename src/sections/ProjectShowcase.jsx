import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import './ProjectShowcase.css';

const projects = [
  {
    id: 1,
    title: "SalesTown CRM",
    category: "erp",
    uiType: "website",
    mediaUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    description: "CRM and Lead Management Platform for businesses.",
    tags: ["PHP", "React", "MySQL"]
  },
  {
    id: 2,
    title: "AI Chatbot with MCP",
    category: "ai",
    uiType: "website",
    mediaUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    description: "Conversational chatbot using Model Context Protocol to connect LLMs with APIs.",
    tags: ["Node.js", "MCP", "OpenAI", "Pinecone"]
  },
  {
    id: 3,
    title: "Expo Machine Tools",
    category: "web",
    uiType: "website",
    mediaUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
    description: "Corporate website and ERP system for industrial machinery management.",
    tags: ["PHP", "MySQL", "JavaScript"]
  },
  {
    id: 4,
    title: "Trading Application",
    category: "web",
    uiType: "website",
    mediaUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1000",
    description: "Real-time trading module with live data streaming and instant order execution.",
    tags: ["Node.js", "Socket.IO", "KITE API"]
  }
];

const ProjectShowcase = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <AnimatedSection id="showcase" className="showcase-section">
      <div className="showcase-header">
        <h2 className="section-title">My <span className="text-gradient-multi">Project Showcase</span></h2>
        <p className="section-subtitle">Explore my work across different domains.</p>
        
        <div className="showcase-filters">
          {['all', 'web', 'ai', 'erp'].map(type => (
            <button 
              key={type} 
              className={`filter-btn ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="showcase-grid">
        {filteredProjects.map(project => (
          <GlassCard key={project.id} className="showcase-card">
            <div className={`media-container type-${project.uiType}`}>
              
              {/* Website Mockup */}
              {project.uiType === 'website' && (
                <div className="browser-mockup">
                  <div className="browser-header">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <img src={project.mediaUrl} alt={project.title} className="mockup-img" />
                </div>
              )}

              {/* Mobile Mockup */}
              {project.uiType === 'mobile' && (
                <div className="mobile-mockup">
                  <div className="mobile-notch"></div>
                  <img src={project.mediaUrl} alt={project.title} className="mockup-img" />
                </div>
              )}

              {/* YouTube Embed */}
              {project.uiType === 'youtube' && (
                <div className="video-embed">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={project.embedUrl} 
                    title={project.title} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen>
                  </iframe>
                </div>
              )}

              {/* Instagram Embed */}
              {project.uiType === 'instagram' && (
                <div className="video-embed insta-embed">
                   <iframe 
                    src={project.embedUrl} 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    allowtransparency="true">
                  </iframe>
                </div>
              )}
            </div>

            <div className="showcase-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="showcase-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tech-tag">{tag}</span>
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
