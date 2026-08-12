import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Code, Settings, TrendingUp } from 'lucide-react';
import GlowButton from '../components/GlowButton';
import AnimatedBlocks from '../components/AnimatedBlocks';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      {/* Background Decorative Elements */}
      <div className="hero-bg-elements">
        <AnimatedBlocks variant={1} />
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-container">



        <motion.div
          className="hero-logo-wrapper"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="logo-icon">
            <span className="angle-bracket text-gradient-blue">&lt;</span>
            <span className="pc-text">PS</span>
            <span className="angle-bracket text-gradient-orange">&gt;</span>
            <div className="orbit orbit-1"></div>
            <div className="orbit orbit-2"></div>
          </div>
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="hero-title">Premjeet<span className="text-gradient-blue"> Singh</span></h1>
          <h2 className="hero-subtitle">
            <span className="line"></span>
            Full Stack Engineer | AI-Integrated Application Developer
            <span className="line"></span>
          </h2>

          <div className="hero-actions">
            <Link to="/#portfolio"><GlowButton>View Projects</GlowButton></Link>
            <Link to="/contact"><GlowButton variant="secondary">Contact Me</GlowButton></Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
