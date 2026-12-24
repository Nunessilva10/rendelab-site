import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rendelab.com',
  redirects: { '/servicos/flow': '/servicos/whatsapp/' },
  vite: { plugins: [tailwindcss()] },
});
