import React from 'react';
import ProjectShowcase from '../sections/ProjectShowcase';
import ImpactMetrics from '../sections/ImpactMetrics';
import CommunityCTA from '../sections/CommunityCTA';

const PortfolioPage = () => {
  return (
    <div className="page-wrapper">
      <ProjectShowcase />
      <ImpactMetrics />
      <CommunityCTA />
    </div>
  );
};

export default PortfolioPage;
