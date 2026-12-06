// Sitemap con las dos versiones de cada página (hreflang) más la demo y el playground
import { documented } from '../data/catalog.js';
import { routes } from '../lib/i18n.js';

export function GET({ site }) {
  const pairs = [
    [routes.es.start, routes.en.start],
    [routes.es.components, routes.en.components],
    ...documented.map((d) => [routes.es.component(d.slug), routes.en.component(d.slug)]),
  ];
  const url = (path) => new URL(path, site).href;
  const alt = (es, en) =>
    `<xhtml:link rel="alternate" hreflang="es" href="${url(es)}"/><xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url(es)}"/>`;
  const entries = [
    `<url><loc>${url('/')}</loc></url>`,
    `<url><loc>${url('/playground.html')}</loc></url>`,
    ...pairs.flatMap(([es, en]) => [`<url><loc>${url(es)}</loc>${alt(es, en)}</url>`, `<url><loc>${url(en)}</loc>${alt(es, en)}</url>`]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  ${entries.join('\n  ')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
