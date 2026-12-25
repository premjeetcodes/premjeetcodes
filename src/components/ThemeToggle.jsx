import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { applyTheme } from '../utils/palettes';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });

  useEffect(() => {
    const onThemeSync = (e) => {
      if (e.detail === 'dark' || e.detail === 'light') {
        setIsDark(e.detail === 'dark');
      }
    };
    window.addEventListener('theme-change', onThemeSync);
    return () => window.removeEventListener('theme-change', onThemeSync);
  }, []);

  const handleToggle = () => {
    const next = isDark ? 'light' : 'dark';
    setIsDark(!isDark);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? (
        <Sun size={18} className="icon-sun" aria-hidden="true" />
      ) : (
        <Moon size={18} className="icon-moon" aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
