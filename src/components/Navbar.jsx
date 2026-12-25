import React, { useState, useEffect, useMemo } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import GlowButton from './GlowButton';
import ThemeToggle from './ThemeToggle';
import PaletteSwitcher from './PaletteSwitcher';
import './Navbar.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'AI Lab', path: '/#ai-lab' },
  { name: 'Experience', path: '/#experience' },
  { name: 'Projects', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === 'undefined') return 'Ctrl+K';
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);
    return isMac ? '⌘K' : 'Ctrl+K';
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const openPalette = () => {
    closeMenu();
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu} aria-label="Premjeet Singh Home">
          <span className="logo-badge mono">&lt;PS/&gt;</span>
          <span className="logo-wordmark">Premjeet Singh</span>
        </Link>

        <nav className="desktop-menu" aria-label="Primary navigation">
          {navLinks.map((link) =>
            link.path.includes('#') ? (
              <Link key={link.name} to={link.path} className="nav-link">
                {link.name}
              </Link>
            ) : (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="navbar-actions desktop-actions">
          <button
            type="button"
            className="cmd-trigger mono"
            onClick={openPalette}
            aria-label={`Open command palette (${shortcutLabel})`}
            title={`Command palette (${shortcutLabel})`}
          >
            <Search size={13} aria-hidden="true" />
            <span>{shortcutLabel}</span>
          </button>
          <PaletteSwitcher />
          <ThemeToggle />
          <Link to="/contact">
            <GlowButton>Connect</GlowButton>
          </Link>
        </div>

        <div className="mobile-controls">
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={openPalette}
            aria-label="Open command palette"
          >
            <Search size={18} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        {navLinks.map((link) =>
          link.path.includes('#') ? (
            <Link key={link.name} to={link.path} className="mobile-nav-link" onClick={closeMenu}>
              {link.name}
            </Link>
          ) : (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          )
        )}
        <div className="mobile-palette-row">
          <span className="mono mobile-palette-label">Palette</span>
          <PaletteSwitcher />
        </div>
        <div className="mobile-menu-actions">
          <Link to="/contact" onClick={closeMenu}>
            <GlowButton className="full-width">Hire / Connect</GlowButton>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
