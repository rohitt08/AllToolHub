import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const siteUrl = (process.env.SITE_URL || 'https://alltoolhub.utilss.workers.dev').replace(/\/+$/, '');

const toolsPath = path.join(rootDir, 'src', 'data', 'tools.ts');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

const content = fs.readFileSync(toolsPath, 'utf-8');
const ids = [...new Set([...content.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]))];
const lastmod = new Date().toISOString().split('T')[0];

const escapeXml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeXml(`${siteUrl}/`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
`;

for (const id of ids) {
  const loc = escapeXml(`${siteUrl}/?tool=${encodeURIComponent(id)}`);
  xml += `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;
}

xml += `</urlset>\n`;

const existing = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf-8') : null;
if (existing !== xml) {
  fs.writeFileSync(sitemapPath, xml, 'utf-8');
  console.log(`Generated ${sitemapPath} with ${ids.length + 1} URLs (lastmod: ${lastmod})`);
} else {
  console.log(`Sitemap up to date (${ids.length + 1} URLs, lastmod: ${lastmod})`);
}
