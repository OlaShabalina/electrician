/**
 * Prerenders every route to static HTML (dist/<route>/index.html) so search
 * engines and social previews get full content and meta tags without running
 * JavaScript. Also writes sitemap.xml, robots.txt and 404.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, business } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);

const write = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

for (const r of routes as { path: string }[]) {
  const { html, head } = render(r.path);
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  write(r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html'), page);
  console.log('  prerendered', r.path);
}
{
  const { html, head } = render('/404');
  write(path.join(dist, '404.html'), template.replace('<!--app-head-->', head).replace('<!--app-html-->', html));
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${(routes as { path: string; priority: number; changefreq: string }[])
  .map((r) => `  <url><loc>${business.siteUrl}${r.path === '/' ? '/' : `${r.path}/`}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority.toFixed(1)}</priority></url>`)
  .join('\n')}
</urlset>
`;
write(path.join(dist, 'sitemap.xml'), sitemap);
write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${business.siteUrl}/sitemap.xml\n`);
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Done: ${routes.length} pages, sitemap.xml, robots.txt, 404.html`);
