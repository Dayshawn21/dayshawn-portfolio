import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 4187, strictPort: true } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: 'http://127.0.0.1:4187',
    reducedMotion: 'reduce',
    colorScheme: 'light',
  });
  const errors = new Set();
  page.on('pageerror', error => errors.add(error.message));
  page.on('console', message => {
    if (['warning', 'error'].includes(message.type())) errors.add(message.text());
  });
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const routes = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(match => new URL(match[1]).pathname);
  assert.ok(routes.length >= 4);
  const anchors = new Map();
  const links = new Set();
  for (const path of routes) {
    assert.equal((await page.goto(path)).status(), 200);
    await page.waitForFunction(
      () => document.querySelector('button[aria-label="Dark mode"]')?.getAttribute('aria-pressed') === 'false',
    );
    const slug = path.split('/')[2] || 'home';
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(new URL(await page.locator('link[rel=canonical]').getAttribute('href')).pathname, path);
    anchors.set(path, await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id)));
    for (const link of await page
      .locator('a')
      .evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))) {
      links.add(new URL(link, page.url()).href);
    }
    for (const theme of ['light', 'dark']) {
      const button = page.getByRole('button', { name: 'Dark mode' });
      if (((await button.getAttribute('aria-pressed')) === 'true') !== (theme === 'dark')) await button.click();
      await page.waitForFunction(t => document.documentElement.dataset.theme === t, theme);
      for (const width of [375, 768, 1440, 1920]) {
        await page.setViewportSize({ width, height: width === 375 ? 812 : 1000 });
        await page.evaluate(() => document.fonts.ready);
        // Resizing can switch the selected picture source after page load.
        await page.waitForFunction(() => Array.from(document.images).every(image => image.complete));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + width);
        assert.ok(
          await page.evaluate(() => Array.from(document.images).every(image => image.naturalWidth > 0)),
          `Broken image on ${path} at ${width}px`,
        );
        if (process.env.CAPTURE) {
          const file = `.preview/screens/${slug}-${theme}-${width}`;
          await page.screenshot({ path: `${file}.png`, fullPage: true });
          if (slug === 'home') await page.screenshot({ path: `${file}-hero.png` });
        }
        if (width === 375 || width === 1440) {
          if (!(await page.evaluate(() => !!window.axe)))
            await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
          const issues = await page.evaluate(async () =>
            (
              await window.axe.run({
                runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
              })
            ).violations.map(v => [v.id, v.nodes.map(n => n.target).slice(0, 3)]),
          );
          for (const issue of issues) errors.add(JSON.stringify([path, theme, issue]));
        }
      }
    }
    await page.getByRole('button', { name: 'Dark mode' }).click();
    if (path.startsWith('/projects/')) {
      for (const stage of await page.locator('.pipeline button').all()) {
        await stage.press('Enter');
        assert.equal(await stage.getAttribute('aria-pressed'), 'true');
        assert.ok(await page.locator('#stage p').last().innerText());
      }
      await page.locator('summary').first().press('Space');
      assert.equal(await page.locator('details[open]').count(), 1);
    }
    console.log('Checked both themes and four widths', path);
  }
  for (const link of links) {
    const { origin, pathname, hash } = new URL(link);
    if (origin !== 'http://127.0.0.1:4187') continue;
    if (hash) assert.ok(anchors.get(pathname)?.includes(hash.slice(1)), link);
    else assert.ok((await page.request.get(link)).ok(), link);
  }
  await page.goto('/');
  await page.setViewportSize({ width: 375, height: 812 });
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').innerText(), 'Home');
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await menu.click();
  await page.getByRole('navigation').getByText('Projects').click();
  assert.equal(new URL(page.url()).hash, '#work');
  const download = page.waitForEvent('download');
  await page.locator('header a[download]').click();
  assert.deepEqual(
    await readFile(await (await download).path()),
    await readFile('public/Dayshawn_Terry_Resume.pdf'),
  );
  await page.locator('.findings a').first().press('Enter');
  await page.waitForURL('**/claim-denial-helper/');
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await page.reload();
  await page.waitForSelector('button[aria-label="Dark mode"][aria-pressed="true"]');
  await page.goto('/#case-study');
  await page.waitForURL('**/projects/lineform/');
  assert.deepEqual([...errors], []);
  console.log('Navigation, download, architecture, accessibility and console checks passed.');
} finally {
  await browser.close();
  server.httpServer.close();
}
