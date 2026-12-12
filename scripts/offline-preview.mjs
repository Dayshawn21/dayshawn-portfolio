import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const previewDirectory = path.join(root, '.preview');

async function embed(directory, output, prefix) {
  let html = await readFile(path.join(directory, 'index.html'), 'utf8');
  const scriptTag = html.match(/<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*><\/script>/);
  const styleTag = html.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/);
  if (!scriptTag || !styleTag)
    throw new Error('Build the Vite application before generating an offline preview.');
  // The fonts are inlined into the CSS below, so the build's font preload has nothing to fetch here.
  html = html.replace(/\s*<link\b[^>]*\brel="preload"[^>]*\bas="font"[^>]*>/g, '');

  function assetPath(url) {
    const file = path.resolve(dist, `.${url}`);
    if (!file.startsWith(`${dist}${path.sep}`)) throw new Error(`Asset is outside the build: ${url}`);
    return file;
  }

  const pdf = await readFile(path.join(dist, 'Dayshawn_Terry_Resume.pdf'));
  const resume = `data:application/pdf;base64,${pdf.toString('base64')}`;
  let script = await readFile(assetPath(scriptTag[1]), 'utf8');
  const originalResume = JSON.stringify('/Dayshawn_Terry_Resume.pdf');
  if (!script.includes(originalResume))
    throw new Error('The offline resume reference could not be located in the build.');
  // Update both rendered HTML and the client constant so hydration agrees.
  script = script.replaceAll(originalResume, JSON.stringify(resume));
  html = html.replaceAll('href="/Dayshawn_Terry_Resume.pdf"', `href="${resume}"`);

  // Same treatment for the project screenshots, which content.ts references by path.
  for (const file of (await readdir(dist)).filter(name => name.endsWith('.jpg'))) {
    const screenshotPath = `/${file}`;
    const screenshot = `data:image/${file.endsWith('.jpg') ? 'jpeg' : 'png'};base64,${(await readFile(path.join(dist, file))).toString('base64')}`;
    if (!script.includes(JSON.stringify(screenshotPath))) continue;
    script = script.replaceAll(JSON.stringify(screenshotPath), JSON.stringify(screenshot));
    // Paths can sit inside a multi-candidate srcset; no listed path is a substring of another, so replace every occurrence.
    html = html.replaceAll(screenshotPath, screenshot);
  }

  let css = await readFile(assetPath(styleTag[1]), 'utf8');
  for (const match of [...css.matchAll(/url\(([^)]+)\)/g)]) {
    const url = match[1].replace(/^['"]|['"]$/g, '');
    if (!url.startsWith('/assets/')) continue;
    const font = await readFile(assetPath(url));
    css = css.replaceAll(match[0], `url(data:font/woff2;base64,${font.toString('base64')})`);
  }
  const icon = await readFile(path.join(dist, 'favicon.svg'));
  html = html.replace('href="/favicon.svg"', `href="data:image/svg+xml;base64,${icon.toString('base64')}"`);
  html = html.replace(styleTag[0], () => `<style>${css}</style>`);
  html = html.replace(
    scriptTag[0],
    () => `<script type="module">${script.replaceAll('</script', '<\\/script')}</script>`,
  );

  // Local files need explicit index filenames. Keep production URLs intact during hydration.
  const navigation = `<script>
    document.addEventListener('click', event => {
      const href = event.target.closest('a')?.getAttribute('href');
      if (!href?.startsWith('/')) return;
      event.preventDefault();
      const [route, hash] = href.split('#');
      location.href = '${prefix}' + route.slice(1) + 'index.html' + (hash ? '#' + hash : '');
    });
  </script>`;
  await mkdir(output, { recursive: true });
  await writeFile(path.join(output, 'index.html'), html.replace('</body>', `${navigation}</body>`));
}

await embed(dist, previewDirectory, './');
for (const slug of await readdir(path.join(dist, 'projects'))) {
  await embed(path.join(dist, 'projects', slug), path.join(previewDirectory, 'projects', slug), '../../');
}
console.log('Offline homepage and case studies ready in .preview/');
