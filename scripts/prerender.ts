import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');
const ssrTmpDir = path.resolve(rootDir, '.ssr-tmp');

const SITE_URL = 'https://xeenaps.maindi.id';

function buildSitemapXml(lastmod: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

async function run(): Promise<void> {
  const ssrEntryPath = path.resolve(ssrTmpDir, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry bundle not found at ${ssrEntryPath}`);
  }

  const distIndexPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`Client build index.html not found at ${distIndexPath}`);
  }

  const ssrModule = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: () => string;
  };
  const appHtml = ssrModule.render();

  const template = fs.readFileSync(distIndexPath, 'utf-8');
  const rootPlaceholder = '<div id="root"></div>';

  if (!template.includes(rootPlaceholder)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const prerenderedHtml = template.replace(
    rootPlaceholder,
    `<div id="root">${appHtml}</div>`,
  );

  fs.writeFileSync(distIndexPath, prerenderedHtml, 'utf-8');

  const todayIso = new Date().toISOString().split('T')[0];
  const sitemapContent = buildSitemapXml(todayIso);
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapContent, 'utf-8');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapContent, 'utf-8');
  }

  fs.rmSync(ssrTmpDir, { recursive: true, force: true });

  console.log(
    `[prerender] Pre-rendered dist/index.html (${appHtml.length} chars) and updated sitemap.xml (${todayIso}).`,
  );
}

run().catch((err: unknown) => {
  console.error('[prerender] Failed:', err);
  fs.rmSync(ssrTmpDir, { recursive: true, force: true });
  process.exit(1);
});
