import React from 'react';
import Services from '../sections/Services';
import TechStack from '../sections/TechStack';
import CommunityCTA from '../sections/CommunityCTA';

const ServicesPage = () => {
  return (
    <div className="page-wrapper">
      <Services />
      <TechStack />
      <CommunityCTA />
    </div>
  );
};

export default ServicesPage;
