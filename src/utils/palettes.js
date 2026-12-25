export const PALETTES = [
  { id: 'violet', label: 'AI Violet & Cyan', swatch: 'linear-gradient(135deg, #7c3aed, #06b6d4)' },
  { id: 'emerald', label: 'IDE Emerald & Sky', swatch: 'linear-gradient(135deg, #10b981, #0ea5e9)' },
  { id: 'amber', label: 'Cobalt & Amber', swatch: 'linear-gradient(135deg, #2563eb, #ea580c)' },
  { id: 'rose', label: 'Indigo & Neural Rose', swatch: 'linear-gradient(135deg, #6366f1, #ec4899)' },
];

export function applyPalette(paletteId) {
  document.documentElement.setAttribute('data-palette', paletteId);
  localStorage.setItem('palette', paletteId);
  window.dispatchEvent(new CustomEvent('palette-change', { detail: paletteId }));
}

export function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme-v2', next);
  window.dispatchEvent(new CustomEvent('theme-change', { detail: next }));
}

export function toggleThemeGlobal() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  return next;
}
