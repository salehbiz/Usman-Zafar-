// Build-time prerender: renders every route to static HTML so search engines
// and AI crawlers see full content, titles, descriptions and structured data.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const SITE = 'https://www.usmanzafar.com';
const template = await readFile(join(DIST, 'index.html'), 'utf8');
const { render, getSeo, allRoutes, headHtml, NOT_FOUND } = await import(pathToFileURL(join('dist-ssr', 'entry-server.js')).href);

const page = (head, body) => template
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace('<!--seo-head-->', head)
  .replace('<div id="root"></div>', `<div id="root" data-prerendered>${body}</div>`);

const routes = [...new Set(allRoutes())];
let ok = 0;
for (const route of routes) {
  const seo = getSeo(route);
  const html = await render(route);
  const out = route === '/' ? join(DIST, 'index.html') : join(DIST, route, 'index.html');
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, page(headHtml(seo), html));
  ok++;
}
await writeFile(join(DIST, '404.html'), page(headHtml(NOT_FOUND), await render('/__not-found__')));

// Sitemap: only canonical URLs
const canon = [...new Set(routes.map(r => getSeo(r).canonical))];
const today = new Date().toISOString().slice(0, 10);
const prio = u => u === SITE + '/' ? '1.0' : /enterprise|premium|growth|essential|board-advis|market-entry|non-executive|fractional|ppp-bot|\/services$/.test(u) ? '0.9' : /\/blogs\//.test(u) ? '0.6' : '0.8';
await writeFile(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  canon.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`).join('\n') +
  `\n</urlset>\n`);
await rm('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${ok} pages + 404, sitemap with ${canon.length} URLs`);
