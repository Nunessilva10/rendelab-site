import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rendelab.com',
  vite: { plugins: [tailwindcss()] },
});
