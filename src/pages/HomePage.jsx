import React from 'react';
import Hero from '../sections/Hero';
import Clients from '../sections/Clients';
import AILab from '../sections/AILab';
import Experience from '../sections/Experience';
import ProjectShowcase from '../sections/ProjectShowcase';
import TechStack from '../sections/TechStack';
import ImpactMetrics from '../sections/ImpactMetrics';
import Services from '../sections/Services';
import About from '../sections/About';
import FAQ from '../sections/FAQ';
import CommunityCTA from '../sections/CommunityCTA';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Clients />
      <AILab />
      <Experience />
      <ProjectShowcase />
      <ImpactMetrics />
      <TechStack />
      <Services />
      <div className="container">
        <div className="section-header-center" style={{ marginTop: '2rem', marginBottom: '0.5rem' }}>
          <span className="section-eyebrow">Approach</span>
          <h2 className="section-title">
            Engineering <span className="text-gradient-blue">Pillars</span>
          </h2>
          <p className="section-subtitle">
            Core foundations I bring to senior backend, full stack, and AI systems teams.
          </p>
        </div>
      </div>
      <About />
      <FAQ />
      <CommunityCTA />
    </>
  );
};

export default HomePage;
