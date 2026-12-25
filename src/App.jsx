import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import './App.css';

function App() {
  const basename = import.meta.env.BASE_URL;

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={basename}>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="refund-policy" element={<RefundPolicyPage />} />
              <Route path="*" element={<HomePage />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
