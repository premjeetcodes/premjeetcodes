import React from 'react';
import { motion } from 'framer-motion';

const AnimatedSection = ({ children, className = '', id = '' }) => {
  return (
    <motion.section
      id={id}
      className={`section-padding ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">{children}</div>
    </motion.section>
  );
};

export default AnimatedSection;
