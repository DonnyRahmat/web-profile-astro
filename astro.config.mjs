// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Gunakan react() saja di sini. Tailwind v4 tidak memerlukan integrasi Astro lagi.
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});