// Checks the built site in dist/: pages render, internal links resolve,
// sitemap lists every page, canonical/meta present, no noindex.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(dist);
const toPath = (f) => {
  const r = '/' + relative(dist, f).split('\\').join('/');
  return r.endsWith('index.html') ? r.slice(0, -'index.html'.length) : r;
};
const isVerificationFile = (p) => /^\/google[0-9a-f]+\.html$/i.test(p);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !isVerificationFile(toPath(f)));
const errors = [];
const titles = new Map();
const descs = new Map();

const sitemapFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
const sitemapUrls = sitemapFiles.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const sitemapPaths = new Set(sitemapUrls.map((u) => new URL(u).pathname));

let internalLinks = 0;
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const path = toPath(f);
  const is404 = path === '/404.html';
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html) && !is404) errors.push(path + ': has noindex');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title) errors.push(path + ': missing title');
  if (!desc) errors.push(path + ': missing meta description');
  if (!canon) errors.push(path + ': missing canonical');
  else if (new URL(canon).pathname !== path && !is404) errors.push(path + ': canonical mismatch ' + canon);
  if (!is404) {
    if (titles.has(title)) errors.push(path + ': duplicate title with ' + titles.get(title));
    titles.set(title, path);
    if (descs.has(desc)) errors.push(path + ': duplicate description with ' + descs.get(desc));
    descs.set(desc, path);
    if (!sitemapPaths.has(path)) errors.push(path + ': not in sitemap');
    if (!/<h1[\s>]/.test(html)) errors.push(path + ': missing h1');
  }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    internalLinks++;
    const target = href.split('#')[0].split('?')[0];
    const abs = target.startsWith('/') ? target : join(path, target);
    const fp = join(dist, abs);
    const ok = existsSync(fp) && (statSync(fp).isFile() || existsSync(join(fp, 'index.html')));
    if (!ok) errors.push(path + ': broken internal link ' + href);
  }
}
for (const p of sitemapPaths) {
  if (!existsSync(join(dist, p, 'index.html'))) errors.push('sitemap lists missing page ' + p);
}
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!/Allow: \//.test(robots) || /Disallow: \/\s*$/m.test(robots)) errors.push('robots.txt does not allow crawl');
if (!/Sitemap: https?:\/\/\S+sitemap-index\.xml/.test(robots)) errors.push('robots.txt missing Sitemap line');
if (!existsSync(join(dist, 'sitemap-index.xml'))) errors.push('sitemap-index.xml missing');

console.log('HTML pages: ' + htmlFiles.length + '; sitemap URLs: ' + sitemapPaths.size + '; internal links checked: ' + internalLinks);
if (errors.length) {
  console.log('ERRORS:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log('OK: all checks passed');
