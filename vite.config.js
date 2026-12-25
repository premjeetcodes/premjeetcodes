import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use '/' for Vercel and root hosting; override with --base=/premjeetcodes/ for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
