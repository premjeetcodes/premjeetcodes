import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, Sparkles, Mail, Palette, ArrowRight, X, Sun } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PALETTES, applyPalette } from '../utils/palettes';
import { profile } from '../data/profileData';
import './CommandPalette.css';

const CommandPalette = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };

  const actions = useMemo(
    () => [
      { id: 'ai', group: 'AI & Tools', label: 'Open Ask Premjeet AI Twin', icon: Sparkles, run: () => window.dispatchEvent(new CustomEvent('open-ai-assistant')) },
      { id: 'lab', group: 'AI & Tools', label: 'Jump to Live RAG Vector Lab', icon: Sparkles, run: () => navigate('/#ai-lab') },
      { id: 'exp', group: 'Navigate', label: 'Experience Timeline', icon: ArrowRight, run: () => navigate('/#experience') },
      { id: 'proj', group: 'Navigate', label: 'Projects & Case Studies', icon: ArrowRight, run: () => navigate('/portfolio') },
      { id: 'about', group: 'Navigate', label: 'About & Summary', icon: ArrowRight, run: () => navigate('/about') },
      { id: 'services', group: 'Navigate', label: 'Capabilities & Skills', icon: ArrowRight, run: () => navigate('/services') },
      { id: 'contact', group: 'Navigate', label: 'Contact Page', icon: ArrowRight, run: () => navigate('/contact') },
      {
        id: 'theme-toggle',
        group: 'Appearance',
        label: 'Toggle Light / Dark Mode',
        icon: Sun,
        run: () => {
          const cur = document.documentElement.getAttribute('data-theme');
          const next = cur === 'light' ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', next);
          localStorage.setItem('theme', next);
        },
      },
      ...PALETTES.map((p) => ({
        id: `palette-${p.id}`,
        group: 'Color Palettes',
        label: `Switch palette: ${p.label}`,
        icon: Palette,
        run: () => applyPalette(p.id),
      })),
      {
        id: 'copy-email',
        group: 'Connect',
        label: `Copy Email (${profile.email})`,
        icon: Mail,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            showToast('Email copied!');
          } catch {
            // ignore
          }
        },
      },
      { id: 'github', group: 'Connect', label: 'Open GitHub Profile', icon: FaGithub, run: () => window.open(profile.github, '_blank', 'noopener,noreferrer') },
      { id: 'linkedin', group: 'Connect', label: 'Open LinkedIn Profile', icon: FaLinkedinIn, run: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer') },
    ],
    [navigate]
  );

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  const handleRun = (action) => {
    action.run();
    if (action.id !== 'copy-email') setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className="cmd-modal glass-panel"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-search-row">
              <Search size={18} className="cmd-search-icon" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, palette, or page..."
                className="cmd-input"
              />
              <button type="button" className="cmd-close-btn" onClick={() => setOpen(false)} aria-label="Close command palette">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <p className="cmd-empty">No commands match &ldquo;{query}&rdquo;.</p>
              ) : (
                filtered.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      className="cmd-item"
                      onClick={() => handleRun(action)}
                    >
                      <span className="cmd-item-left">
                        <Icon size={15} aria-hidden="true" />
                        <span>{action.label}</span>
                      </span>
                      <span className="cmd-group mono">{action.group}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="cmd-footer mono">
              <span>{toast || 'Press Esc to close'}</span>
              <span>Ctrl / ⌘ + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
