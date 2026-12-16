import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// `base` must match the GitHub repository name so asset URLs resolve
// under https://maxkarltun.github.io/Max-Karltun-Portfolio-Hub/
export default defineConfig({
  base: '/Max-Karltun-Portfolio-Hub/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
