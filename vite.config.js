import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  css: {
    // tachyons still ships the old IE `*zoom` hack; strip it instead of failing the build.
    lightningcss: { errorRecovery: true },
  },
});
