// QA helper: section screenshots + overflow/console checks.
// Usage: node scripts/qa/shots.mjs   (needs Playwright; see README → QA scripts)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(process.env.PW_DIR ? path.join(process.env.PW_DIR, 'package.json') : import.meta.url);
const pw = require('playwright');

const outDir = process.env.OUT || '/tmp/shots';
fs.mkdirSync(outDir, { recursive: true });
const url = process.env.URL || 'http://localhost:3000/';
const only = process.env.BROWSER || 'chromium';
const browser = await pw[only].launch();

const targets = [
  { name: 'hero', sel: '#top' },
  { name: 'treatments', sel: '#treatments' },
  { name: 'whyus', sel: '#why-us' },
  { name: 'doctors', sel: '#doctors' },
  { name: 'firstvisit', sel: '#first-visit' },
  { name: 'visit', sel: '#visit' },
  { name: 'book', sel: '#book' },
  { name: 'faq', sel: '#faq' },
];
const widths = (process.env.WIDTHS || '1440,768,390').split(',').map(Number);

for (const width of widths) {
  const height = width >= 1200 ? 900 : width >= 700 ? 1024 : 844;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  const info = await page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const offenders = [];
    if (document.documentElement.scrollWidth > w + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.right <= w + 1) continue;
        let a = el.parentElement, clipped = false;
        while (a && a !== document.body) {
          if (/(hidden|clip|auto|scroll)/.test(getComputedStyle(a).overflowX)) { clipped = true; break; }
          a = a.parentElement;
        }
        if (!clipped) offenders.push(`${el.tagName}.${String(el.className).slice(0, 70)} L${Math.round(r.left)} R${Math.round(r.right)}`);
      }
    }
    return {
      scrollW: document.documentElement.scrollWidth,
      clientW: w,
      h1Count: document.querySelectorAll('h1').length,
      h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' '),
      offenders: offenders.slice(0, 8),
    };
  });
  console.log(width, JSON.stringify(info), 'console errors:', errors.length ? errors : 'none');
  for (const t of targets) {
    const el = page.locator(t.sel);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    await el.screenshot({ path: `${outDir}/${only}-${width}-${t.name}.png` });
  }
  const closing = page.locator('main > section:last-child');
  await closing.scrollIntoViewIfNeeded();
  await closing.screenshot({ path: `${outDir}/${only}-${width}-closing.png` });
  const footer = page.locator('footer');
  await footer.scrollIntoViewIfNeeded();
  await footer.screenshot({ path: `${outDir}/${only}-${width}-footer.png` });
  await page.screenshot({ path: `${outDir}/${only}-${width}-full.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log('done');
