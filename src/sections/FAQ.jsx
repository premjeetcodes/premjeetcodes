import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { faqs } from '../data/profileData';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <AnimatedSection id="faq" className="faq-section">
      <div className="section-header-center">
        <span className="section-eyebrow">Q&amp;A</span>
        <h2 className="section-title">
          Common <span className="text-gradient-blue">Questions</span>
        </h2>
        <p className="section-subtitle">
          Quick answers for recruiters, engineering leaders, and teams exploring collaboration.
        </p>
      </div>

      <div className="faq-container glass-panel">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <h3 className="faq-heading">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className="faq-icon" size={20} aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} className="faq-answer" role="region" hidden={!isOpen}>
                <p>{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
};

export default FAQ;
