import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // This repository is published as a project site under /Portfolio/.
  base: '/Portfolio/',
});
