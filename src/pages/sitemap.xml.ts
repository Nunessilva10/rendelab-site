import { servicos } from '../data/servicos';

// Sitemap gerado no build. Textos novos do blog e serviços entram sozinhos (sem /demo/ e /proposta/).
const SITE = 'https://rendelab.com';
const posts = Object.values(import.meta.glob('./blog/*.md', { eager: true })) as { url: string; frontmatter: { data: string } }[];
const paginas: [string, string?][] = [
  ['/'], ['/servicos/'], ...servicos.map((s): [string] => [`/servicos/${s.slug}/`]),
  ['/como-funciona/'], ['/planos/'], ['/cases/'], ['/lab/'], ['/demonstracao/'], ['/marca/'],
  ['/blog/'], ...posts.map((p): [string, string] => [`${p.url}/`, p.frontmatter.data]),
  ['/politica-de-privacidade/'], ['/contato/'],
];

export function GET() {
  const urls = paginas.map(([p, d]) => `  <url><loc>${SITE}${p}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
