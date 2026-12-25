import React, { useEffect, useState } from 'react';
import { PALETTES, applyPalette } from '../utils/palettes';
import './PaletteSwitcher.css';

const PaletteSwitcher = () => {
  const [palette, setPalette] = useState(() => localStorage.getItem('palette') || 'violet');

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);

    const onSync = (e) => {
      if (e.detail && e.detail !== palette) setPalette(e.detail);
    };
    window.addEventListener('palette-change', onSync);
    return () => window.removeEventListener('palette-change', onSync);
  }, [palette]);

  const handleSelect = (id) => {
    setPalette(id);
    applyPalette(id);
  };

  return (
    <div className="palette-switcher" role="group" aria-label="Choose color palette">
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`palette-dot ${palette === p.id ? 'active' : ''}`}
          style={{ background: p.swatch }}
          onClick={() => handleSelect(p.id)}
          aria-label={`Use ${p.label} palette`}
          aria-pressed={palette === p.id}
          title={p.label}
        />
      ))}
    </div>
  );
};

export default PaletteSwitcher;
