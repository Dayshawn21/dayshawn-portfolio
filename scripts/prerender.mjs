import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { Resvg } from '@resvg/resvg-js';

const origin = 'https://www.dayshawnterry.com';
const images = process.env.PORTFOLIO_SITE_ORIGIN?.replace(/\/$/, '') || origin;
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(images)) throw Error('Invalid preview origin');
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' });
try {
  const { pages, render } = await server.ssrLoadModule('/src/entry-server.tsx');
  const shell = await readFile('dist/index.html', 'utf8');
  const template = await readFile('public/social-card.svg', 'utf8');
  const font = (await readdir('dist/assets')).find(file => /^archivo-latin-wdth-normal-.+\.woff2$/.test(file));
  if (!font || !shell.includes('<div id="root"></div>')) throw Error('Incomplete Vite output');
  const fontFiles = [fileURLToPath(new URL('./fonts/archivo-latin-400-normal.ttf', import.meta.url))];
  const urls = [];
  for (const { slug, title, description } of pages) {
    const path = slug ? `/projects/${slug}/` : '/';
    const url = origin + path;
    urls.push(url);
    const name = escapeHtml(`${title} | Dayshawn Terry`);
    const image = `${images + path}social-card.png`;
    const metadata = `<title>${name}</title>
    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>
    <link rel="canonical" href="${url}">
    <meta name="description" content="${escapeHtml(description)}">
    <meta property="og:type" content="${slug ? 'article' : 'website'}">
    <meta property="og:url" content="${url}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    ${['og', 'twitter']
      .flatMap(prefix =>
        Object.entries({ title: name, description: escapeHtml(description), image, 'image:alt': name }).map(
          ([key, value]) =>
            `<meta ${prefix === 'og' ? 'property' : 'name'}="${prefix}:${key}" content="${value}">`,
        ),
      )
      .join('\n    ')}`;
    const html = shell
      .replace(/<title>.*?<\/title>/, () => metadata)
      .replace('<div id="root"></div>', () => `<div id="root">${render(slug)}</div>`);
    const svg = slug
      ? template
          .replace('Full-Stack, Forward', escapeHtml(title))
          .replace('>Deployed &amp; AI Engineer<', '>Engineering case study<')
      : template;
    const png = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false } }).render().asPng();
    await mkdir(`dist${path}`, { recursive: true });
    await writeFile(`dist${path}index.html`, html);
    await writeFile(`dist${path}social-card.png`, png);
  }
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${url}</loc></url>`).join('')}</urlset>`,
  );
  console.log('Generated HTML and social cards for', urls.length, 'pages.');
} finally {
  await server.close();
}
