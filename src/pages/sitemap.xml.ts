import { visiveis } from '../data/servicos';

// Sitemap gerado no build. Lista as paginas publicas do site (sem /demo/ e /proposta/).
const SITE = 'https://rendelab.com';

const paginas = [
  '/',
  '/servicos/',
  ...visiveis.map((s) => `/servicos/${s.slug}/`),
  '/como-funciona/',
  '/planos/',
  '/cases/',
  '/lab/',
  '/demonstracao/',
  '/marca/',
  '/blog/',
  '/blog/site-ou-instagram/',
  '/blog/quanto-investir-em-anuncio/',
  '/politica-de-privacidade/',
  '/contato/',
];

export function GET() {
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .map((p) => `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${hoje}</lastmod>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
