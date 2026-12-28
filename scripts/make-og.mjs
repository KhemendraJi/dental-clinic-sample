// Regenerates public/og-image.jpg (1200×630) and public/apple-touch-icon.png (180×180).
// Optional tool: needs Playwright (Chromium) and Sharp. Example:
//   PW_DIR=/path/to/node_modules-with-playwright-and-sharp node scripts/make-og.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(process.env.PW_DIR ? path.join(process.env.PW_DIR, 'package.json') : import.meta.url);
const pw = require('playwright');
const sharp = require('sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import fs from 'node:fs';
// Embed fonts and the illustration as data URIs so the page can be rendered from memory.
const fontUrl = (file) =>
  'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'public', 'fonts', file)).toString('base64');
const heroUrl =
  'data:image/webp;base64,' + fs.readFileSync(path.join(root, 'public', 'hero-arch-440.webp')).toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Zodiak";src:url("${fontUrl('zodiak-800.woff2')}") format("woff2");font-weight:800}
@font-face{font-family:"Zodiak";src:url("${fontUrl('zodiak-900.woff2')}") format("woff2");font-weight:900}
@font-face{font-family:"Switzer";src:url("${fontUrl('switzer-500.woff2')}") format("woff2");font-weight:500}
@font-face{font-family:"Switzer";src:url("${fontUrl('switzer-600.woff2')}") format("woff2");font-weight:600}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#F1F4EE;color:#0E2A25;font-family:"Switzer",sans-serif;overflow:hidden;position:relative}
.wrap{position:absolute;inset:0;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between;z-index:2}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:14px}
.brand b{font-family:"Zodiak";font-weight:800;font-size:30px;letter-spacing:-.02em;display:block;line-height:1}
.brand small{display:block;margin-top:7px;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#3D5750}
.pill{border:1px solid rgba(14,42,37,.25);border-radius:999px;padding:10px 18px;font-size:15px;font-weight:600}
h1{font-family:"Zodiak";font-weight:800;font-size:88px;line-height:.95;letter-spacing:-.035em;max-width:720px}
h1 em{font-style:normal;color:#D9431A}
.bottom{display:flex;align-items:center;gap:14px;font-size:20px;font-weight:600}
.tag{background:#FF6B3D;border-radius:999px;padding:12px 22px;color:#0E2A25}
.tag2{border:1px solid rgba(14,42,37,.3);border-radius:999px;padding:12px 22px}
.arch{position:absolute;right:64px;top:78px;width:300px;height:400px;border-radius:999px 999px 34px 34px;overflow:hidden;border:7px solid #0E2A25;background:#0E2A25}
.arch img{width:100%;height:100%;object-fit:cover}
.arch-bg{position:absolute;right:44px;top:98px;width:300px;height:400px;border-radius:999px 999px 34px 34px;background:#FF6B3D}
.dot{position:absolute;right:352px;top:452px;width:54px;height:54px;border-radius:50%;background:#FF6B3D;border:6px solid #F1F4EE}
</style></head><body>
<div class="arch-bg"></div>
<div class="arch"><img src="${heroUrl}" alt=""></div>
<div class="dot"></div>
<div class="wrap">
  <div class="top">
    <div class="brand">
      <svg width="44" height="44" viewBox="0 0 36 36"><path d="M4 30V16.5C4 8.9 10 3.5 18 3.5S32 8.9 32 16.5V30h-7.2V17.2c0-3.9-2.6-6.3-6.8-6.3s-6.8 2.4-6.8 6.3V30H4Z" fill="#0E2A25"/><circle cx="18" cy="26.2" r="3.4" fill="#FF6B3D"/></svg>
      <span><b>Lake City Dental</b><small>Dentist in Arera Colony, Bhopal</small></span>
    </div>
  </div>
  <div>
    <h1>A dental visit that feels <em>lighter.</em></h1>
  </div>
  <div class="bottom">
    <span class="tag">Book appointment</span>
    <span class="tag2">Call or WhatsApp</span>
    <span class="pill" style="margin-left:8px">Demo sample site</span>
  </div>
</div>
</body></html>`;

const browser = await pw.chromium.launch({ args: ['--disable-gpu', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const png = await page.screenshot({ type: 'png' });
await browser.close();
await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(root, 'public', 'og-image.jpg'));
await sharp(path.join(root, 'public', 'favicon.svg'), { density: 900 })
  .resize(180, 180)
  .png()
  .toFile(path.join(root, 'public', 'apple-touch-icon.png'));
console.log('og-image.jpg and apple-touch-icon.png written');
