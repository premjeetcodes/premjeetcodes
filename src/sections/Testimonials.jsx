import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { Quote, Star } from 'lucide-react';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './Testimonials.css';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO, TechFlow",
    text: "Working with Premjeet was a game-changer. He completely overhauled our aging infrastructure into a sleek, modern application."
  },
  {
    name: "David Chen",
    role: "Founder, StartupX",
    text: "The attention to detail and performance optimization is unmatched. Our user retention doubled after the new redesign."
  },
  {
    name: "Emily Rodriguez",
    role: "Director, EduLearn",
    text: "He built an incredible LMS for us. The process was smooth, communication was excellent, and the final product exceeded expectations."
  }
];

const Testimonials = () => {
  return (
    <AnimatedSection id="testimonials" className="testimonials-section">
      <AnimatedBlocks variant={1} />
      <h2 className="section-title">Loved From <span className="text-gradient-orange">Clients</span></h2>
      <p className="section-subtitle-center">What Clients Say About Me</p>

      <div className="testimonials-grid">
        {testimonials.map((test, index) => (
          <GlassCard key={index} className="testimonial-card">
            <Quote size={40} className="quote-icon text-gradient-blue" />
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-orange)" color="var(--accent-orange)" />)}
            </div>
            <p className="testimonial-text">"{test.text}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">
                {test.name.charAt(0)}
              </div>
              <div className="author-info">
                <h4>{test.name}</h4>
                <span>{test.role}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Testimonials;
