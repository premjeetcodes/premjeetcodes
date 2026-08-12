import React from 'react';
import About from '../sections/About';
import TechStack from '../sections/TechStack';
import AnimatedSection from '../components/AnimatedSection';

const AboutPage = () => {
  return (
    <div className="page-wrapper" style={{ paddingTop: '4rem' }}>
      <AnimatedSection>
        <h1 className="section-title">About <span className="text-gradient-blue">Me</span></h1>
        <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px', marginBottom: '4rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: '1.8' }}>
            I am a Full Stack Engineer with 7+ years of experience designing and building scalable web applications using PHP, Node.js, React.js, and RESTful APIs, with strong expertise in PostgreSQL, MySQL, and MongoDB database design and optimization. Skilled in cloud deployment on AWS and GCP, and currently building AI-powered features including LLM API integration, Retrieval-Augmented Generation (RAG) with Pinecone, and conversational AI interfaces. Proven track record of improving system efficiency, reducing infrastructure costs, and delivering high-quality software for enterprise clients.
          </p>
        </div>
      </AnimatedSection>
      <About />
      <TechStack />
    </div>
  );
};

export default AboutPage;
