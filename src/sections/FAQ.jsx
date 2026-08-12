import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "How long does it take to build a custom application?",
    answer: "The timeline varies depending on the complexity of the project. A simple website might take 2-4 weeks, while a complex custom ERP or AI integration could take 3-6 months. I provide detailed timelines during the discovery phase."
  },
  {
    question: "Do you provide ongoing support after deployment?",
    answer: "Yes, I offer comprehensive maintenance and support packages to ensure your application remains secure, up-to-date, and performs optimally."
  },
  {
    question: "What technologies do you specialize in?",
    answer: "My core stack includes React, Node.js, Laravel (PHP), and Python for AI/LLM integrations. I use databases like MongoDB, PostgreSQL, and MySQL, tailoring the stack to your specific needs."
  },
  {
    question: "Can you redesign an existing website?",
    answer: "Absolutely! I can take your existing platform and overhaul both the design (UI/UX) and the underlying architecture to meet modern performance and aesthetic standards."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <AnimatedSection id="faq" className="faq-section">
      <h2 className="section-title">Questions I Get <span className="text-gradient-blue">Asked a Lot</span></h2>
      
      <div className="faq-container glass-panel">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${openIndex === index ? 'open' : ''}`}
            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
          >
            <div className="faq-question">
              <h3>{faq.question}</h3>
              <ChevronDown className="faq-icon text-gradient-orange" size={24} />
            </div>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default FAQ;
