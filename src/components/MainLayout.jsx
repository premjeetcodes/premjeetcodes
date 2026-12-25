import React from 'react';
import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Navbar from './Navbar';
import Footer from '../sections/Footer';
import ScrollToTop from './ScrollToTop';
import FloatingSocials from './FloatingSocials';
import AIAssistant from './AIAssistant';
import CommandPalette from './CommandPalette';

const MainLayout = () => {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main id="main-content" style={{ minHeight: '100vh' }}>
        <Outlet />
      </main>
      <Footer />
      <FloatingSocials />
      <AIAssistant />
      <CommandPalette />
    </>
  );
};

export default MainLayout;
