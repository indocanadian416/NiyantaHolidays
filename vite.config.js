import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A relative base ('./') makes the built site work on a GitHub Pages
// project URL (https://<user>.github.io/<repo>/) and on a custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
});
