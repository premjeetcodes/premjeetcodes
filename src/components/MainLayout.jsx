import React from 'react';
import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Navbar from './Navbar';
import Footer from '../sections/Footer';
import ScrollToTop from './ScrollToTop';
import FloatingSocials from './FloatingSocials';

const MainLayout = () => {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Outlet />
      </main>
      <Footer />
      <FloatingSocials />
    </>
  );
};

export default MainLayout;
