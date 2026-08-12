import React from 'react';
import Hero from '../sections/Hero';
import Clients from '../sections/Clients';
import Services from '../sections/Services';
import PortfolioHighlights from '../sections/PortfolioHighlights';
import About from '../sections/About';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import CommunityCTA from '../sections/CommunityCTA';
import ProjectShowcase from '../sections/ProjectShowcase';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <ProjectShowcase />
      <PortfolioHighlights />
      <div className="container">
        <h2 className="section-title" style={{ marginTop: '4rem' }}>Why <span className="text-gradient-blue">Choose Us</span></h2>
      </div>
      <About />
      <Testimonials />
      <FAQ />
      <CommunityCTA />
    </>
  );
};

export default HomePage;
